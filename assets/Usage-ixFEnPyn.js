import{n as e}from"./rolldown-runtime-2s6bX4vc.js";import{t}from"./jsx-runtime-BxfXuubT.js";import{n,r}from"./lib-D2LYnDtu.js";function i(e){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.h1,{id:`usage`,children:`Usage`}),`
`,(0,o.jsx)(t.h3,{id:`public`,children:`Public`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import { UiSocialLinks } from "sawyer-ui"
import type { IUiSocialLinksList } from "sawyer-ui"
`})}),`
`,(0,o.jsx)(t.h3,{id:`internal`,children:`Internal`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import UiSocialLinks from "../../surfaces/UiSocialLinks"
import type { IUiSocialLinksList } from "../../surfaces/UiSocialLinks"
`})}),`
`,(0,o.jsx)(t.h3,{id:`usage-1`,children:`Usage`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`theme="basic"`}),` (по умолчанию) — картинки `,(0,o.jsx)(t.code,{children:`img`}),` фоном серых кругов, для светлого фона`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`theme="light"`}),` — белые иконки в тонких светлых кругах, для тёмного фона`]}),`
`,(0,o.jsxs)(t.li,{children:[`Пункт задаёт `,(0,o.jsx)(t.code,{children:`img`}),` (картинка) и/или `,(0,o.jsx)(t.code,{children:`icon`}),` (иконка React, перекрашивается через
`,(0,o.jsx)(t.code,{children:`currentColor`}),`). Если заданы оба, `,(0,o.jsx)(t.code,{children:`basic`}),` показывает `,(0,o.jsx)(t.code,{children:`img`}),`, `,(0,o.jsx)(t.code,{children:`light`}),` — `,(0,o.jsx)(t.code,{children:`icon`}),`.
Для `,(0,o.jsx)(t.code,{children:`theme="light"`}),` нужен `,(0,o.jsx)(t.code,{children:`icon`}),`: в картинку цвет не передаётся, она остаётся как есть`]}),`
`]}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-tsx`,children:`import { UiSocialLinks } from "sawyer-ui"
import { GithubLogo, TelegramLogo } from "@phosphor-icons/react"

const Socials = () => (
  <UiSocialLinks
    theme="light"
    list={[
      {
        icon: <TelegramLogo weight="fill" />,
        title: "Telegram",
        link: "https://t.me/...",
      },
      {
        icon: <GithubLogo weight="fill" />,
        title: "GitHub",
        link: "https://github.com/...",
      },
    ]}
  />
)
`})})]})}function a(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=t(),n()})))()}s();export{a as default};