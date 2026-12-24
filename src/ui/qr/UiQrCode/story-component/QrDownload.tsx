import { useRef } from "react"

import UiButton from "../../../form/UiButton"
import UiQrCode from "../UiQrCode"

// Сторона картинки в скачанном файле, px. Это SVG: размер можно менять без потерь
const FILE_SIZE = 1000

// SVG со страницы → самостоятельный файл: цвет из CSS переносится в атрибут
const download = (svg: SVGSVGElement) => {
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.removeAttribute("class")
  copy.setAttribute("color", getComputedStyle(svg).color)
  copy.setAttribute("width", String(FILE_SIZE))
  copy.setAttribute("height", String(FILE_SIZE))

  const text = new XMLSerializer().serializeToString(copy)
  const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "qr.svg"
  link.click()
  URL.revokeObjectURL(url)
}

// Код и кнопка, которая сохраняет его в файл
const QrDownload: React.FC<React.ComponentProps<typeof UiQrCode>> = (props) => {
  const ref = useRef<HTMLDivElement>(null)

  const onClick = () => {
    const svg = ref.current?.querySelector("svg")
    if (svg) download(svg)
  }

  return (
    <>
      <div ref={ref} style={{ marginBottom: "24px" }}>
        <UiQrCode {...props} />
      </div>
      <UiButton onClick={onClick}>Download SVG</UiButton>
    </>
  )
}

export default QrDownload
