import{n as e}from"./rolldown-runtime-2s6bX4vc.js";import{t}from"./jsx-runtime-BxfXuubT.js";import{n,r}from"./lib-D2LYnDtu.js";function i(e){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.h1,{id:`usage`,children:`Usage`}),`
`,(0,o.jsx)(t.h3,{id:`public`,children:`Public`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import { UiLinkButton } from "sawyer-ui"
`})}),`
`,(0,o.jsx)(t.h3,{id:`internal`,children:`Internal`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import UiLinkButton from "../../basic/UiLinkButton"
`})}),`
`,(0,o.jsx)(t.h3,{id:`usage-1`,children:`Usage`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[`Ссылка `,(0,o.jsx)(t.code,{children:`<a>`}),` в виде кнопки-пилюли. Вид общий с кнопкой `,(0,o.jsx)(t.code,{children:`UiMenuDropdown`}),` (`,(0,o.jsx)(t.code,{children:`ui/shared/pill`}),`)`]}),`
`,(0,o.jsxs)(t.li,{children:[`По умолчанию открывается в новой вкладке (`,(0,o.jsx)(t.code,{children:`target="_blank"`}),`, как у `,(0,o.jsx)(t.code,{children:`UiLink`}),`)`]}),`
`]}),`
`,(0,o.jsx)(t.p,{children:`Пропсы:`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`size`}),` — `,(0,o.jsx)(t.code,{children:`sm`}),` | `,(0,o.jsx)(t.code,{children:`md`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`md`}),`: высота 36 / 48px`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`variant`}),` — `,(0,o.jsx)(t.code,{children:`filled`}),` | `,(0,o.jsx)(t.code,{children:`outline`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`filled`}),`: заливка или рамка`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`theme`}),` — `,(0,o.jsx)(t.code,{children:`light`}),` | `,(0,o.jsx)(t.code,{children:`dark`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`dark`}),`: светлая кнопка (для тёмного фона) или тёмная`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`icon`}),` — `,(0,o.jsx)(t.code,{children:`React.ReactNode`}),`: иконка перед текстом. Нет — без иконки`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`target`}),` — `,(0,o.jsx)(t.code,{children:`string`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`_blank`}),`: где открыть ссылку`]}),`
`]}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-tsx`,children:`import { UiLinkButton } from "sawyer-ui"
import { GithubLogo, TelegramLogo } from "@phosphor-icons/react"

const Links = () => (
  <>
    <UiLinkButton
      href="https://github.com/anton-sergeenkov"
      size="sm"
      variant="outline"
      theme="light"
      icon={<GithubLogo weight="fill" />}
    >
      GitHub
    </UiLinkButton>

    <UiLinkButton
      href="https://t.me/anton_sergeenkov"
      theme="light"
      icon={<TelegramLogo weight="fill" />}
    >
      Message on Telegram
    </UiLinkButton>
  </>
)
`})})]})}function a(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=t(),n()})))()}s();export{a as default};