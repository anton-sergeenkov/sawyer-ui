import{n as e}from"./rolldown-runtime-2s6bX4vc.js";import{t}from"./jsx-runtime-BxfXuubT.js";import{n,r}from"./lib-D2LYnDtu.js";function i(e){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.h1,{id:`usage`,children:`Usage`}),`
`,(0,o.jsx)(t.h3,{id:`public`,children:`Public`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import { UiMenuDropdown } from "sawyer-ui"
import type { IUiMenuDropdownItem } from "sawyer-ui"
`})}),`
`,(0,o.jsx)(t.h3,{id:`internal`,children:`Internal`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import UiMenuDropdown from "../../menu/UiMenuDropdown"
`})}),`
`,(0,o.jsx)(t.h3,{id:`usage-1`,children:`Usage`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[`Кнопка-пилюля с выпадающим меню: стандартный `,(0,o.jsx)(t.code,{children:`Menu`}),` Mantine, пункты — `,(0,o.jsx)(t.code,{children:`Menu.Item`})]}),`
`,(0,o.jsxs)(t.li,{children:[`Вид кнопки общий с `,(0,o.jsx)(t.code,{children:`UiLinkButton`}),` (`,(0,o.jsx)(t.code,{children:`ui/shared/pill`}),`)`]}),`
`,(0,o.jsx)(t.li,{children:`Меню закрывается по клику на пункт, клику мимо и Esc, пункты переключаются стрелками`}),`
`,(0,o.jsxs)(t.li,{children:[`Пункты — внешние ссылки, открываются в новой вкладке; `,(0,o.jsx)(t.code,{children:`disabled`}),` — пункт без ссылки`]}),`
`,(0,o.jsxs)(t.li,{children:[`Меню рендерится в портал (`,(0,o.jsx)(t.code,{children:`body`}),`): шрифт берётся с `,(0,o.jsx)(t.code,{children:`<html>`}),`, поэтому класс шрифта
подключается на `,(0,o.jsx)(t.code,{children:`<html>`}),`, а не на обёртке страницы`]}),`
`]}),`
`,(0,o.jsx)(t.p,{children:`Пропсы:`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`size`}),` — `,(0,o.jsx)(t.code,{children:`sm`}),` | `,(0,o.jsx)(t.code,{children:`md`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`md`}),`: высота 36 / 48px`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`variant`}),` — `,(0,o.jsx)(t.code,{children:`filled`}),` | `,(0,o.jsx)(t.code,{children:`outline`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`filled`}),`: заливка или рамка`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`theme`}),` — `,(0,o.jsx)(t.code,{children:`light`}),` | `,(0,o.jsx)(t.code,{children:`dark`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`dark`}),`: светлая кнопка (для тёмного фона) или тёмная`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`icon`}),` — `,(0,o.jsx)(t.code,{children:`React.ReactNode`}),`: иконка перед названием. Нет — без иконки`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`position`}),` — `,(0,o.jsx)(t.code,{children:`bottom-start`}),` | `,(0,o.jsx)(t.code,{children:`bottom-end`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`bottom-start`}),`: меню по левому или правому краю кнопки`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`list`}),` — `,(0,o.jsx)(t.code,{children:`IUiMenuDropdownItem[]`}),`: пункты с полями `,(0,o.jsx)(t.code,{children:`title`}),`, `,(0,o.jsx)(t.code,{children:`path`}),`, `,(0,o.jsx)(t.code,{children:`icon?`}),`, `,(0,o.jsx)(t.code,{children:`disabled?`})]}),`
`]}),`
`,(0,o.jsxs)(t.p,{children:[`Значок пункта `,(0,o.jsx)(t.code,{children:`icon`}),`: `,(0,o.jsx)(t.code,{children:`pdf`}),` или `,(0,o.jsx)(t.code,{children:`doc`}),` — тип файла по ссылке.`]}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-tsx`,children:`import { UiMenuDropdown } from "sawyer-ui"
import { DownloadSimple } from "@phosphor-icons/react"

const DownloadCv = () => (
  <UiMenuDropdown
    title="CV"
    size="sm"
    variant="filled"
    theme="light"
    icon={<DownloadSimple weight="bold" />}
    position="bottom-end"
    list={[
      { title: "English version", path: "/cv-en.pdf", icon: "pdf" },
      { title: "Russian version", path: "/cv-ru.docx", icon: "doc" },
    ]}
  />
)
`})})]})}function a(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=t(),n()})))()}s();export{a as default};