import { spawn, type ChildProcess } from "node:child_process"
import { rmSync } from "node:fs"
import { createRequire } from "node:module"
import { constants } from "node:os"
import { resolve } from "node:path"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"

// Режим npm run build:watch — пакет подключён в приложение локально
// (docs/docs/4. Local Package.mdx), dist пересобирается при изменениях в src:
// - dist очищается один раз при запуске, а не при каждой пересборке: иначе вместе
//   с JS удалялись бы типы, а приложение на мгновение теряло бы файлы пакета
// - типы (.d.ts) обновляет параллельный tsc --watch: Vite их не генерирует
function watchPlugin(): Plugin {
  let root = process.cwd()
  let outDir = "dist"
  let tsc: ChildProcess | undefined
  const stopTsc = () => {
    tsc?.kill()
  }

  return {
    name: "sawyer-ui:watch",
    // Только vite build --watch: обычная сборка и Storybook плагин не подключают
    apply: (config) => Boolean(config.build?.watch),
    config: () => ({ build: { emptyOutDir: false } }),
    configResolved(config) {
      root = config.root
      outDir = resolve(root, config.build.outDir)
    },
    buildStart() {
      if (tsc) return
      rmSync(outDir, { recursive: true, force: true })
      const tscBin = createRequire(import.meta.url).resolve(
        "typescript/bin/tsc",
      )
      tsc = spawn(
        process.execPath,
        [
          tscBin,
          "-p",
          "tsconfig.build.json",
          "--watch",
          "--preserveWatchOutput",
        ],
        { cwd: root, stdio: "inherit" },
      )
      // tsc завершается вместе с Vite: и при обычном выходе, и по сигналу
      // (Ctrl+C, остановка задачи в IDE) — иначе остался бы висеть в фоне
      process.on("exit", stopTsc)
      for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
        process.once(signal, () => {
          stopTsc()
          process.exit(128 + constants.signals[signal])
        })
      }
    },
    closeWatcher: stopTsc,
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), watchPlugin()],

  // Сборка в режиме библиотеки: npm run build → папка dist
  build: {
    lib: {
      // Публичный API пакета → dist/index.js ("sawyer-ui")
      entry: "src/index.ts",
      formats: ["es"], // только ES-модули (import/export)
      fileName: "index",
    },
    cssCodeSplit: false, // весь CSS пакета собирается в один файл
    // Без минификации: код пакета минифицирует сборка приложения
    minify: false,
    rollupOptions: {
      // Эти пакеты не попадают в бандл — они возьмутся из node_modules приложения.
      // Регулярки покрывают и подпути: react/jsx-runtime и т.п.
      // У Mantine внешние только JS-модули: CSS из @mantine/core/styles/*
      // собирается в dist/styles.css (см. src/styles/mantine.css)
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^@mantine\/(core|hooks)$/,
        /^@phosphor-icons\/react($|\/)/,
        "classnames",
        "uqr",
      ],
      output: {
        // Компоненты пакета клиентские (Mantine, контекст), поэтому dist/index.js
        // помечается директивой React "use client" — тогда его можно импортировать
        // в серверных компонентах. Обычным React-приложениям она не мешает
        banner: '"use client";',
        // Единственный CSS-файл называем styles.css → dist/styles.css
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".css"))
            return "styles.css"
          return "assets/[name]-[hash][extname]"
        },
      },
    },
  },
})
