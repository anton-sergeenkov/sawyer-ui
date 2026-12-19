import{n as e}from"./rolldown-runtime-2s6bX4vc.js";import{t}from"./jsx-runtime-BxfXuubT.js";import{n,r}from"./lib-D2LYnDtu.js";function i(e){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.h1,{id:`usage`,children:`Usage`}),`
`,(0,o.jsx)(t.h3,{id:`public`,children:`Public`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import { UiProfile } from "sawyer-ui"
`})}),`
`,(0,o.jsx)(t.h3,{id:`internal`,children:`Internal`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-ts`,children:`import UiProfile from "../../surfaces/UiProfile"
`})}),`
`,(0,o.jsx)(t.h3,{id:`usage-1`,children:`Usage`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsx)(t.li,{children:`Аватар 40px с именем и подписью, например автор сайта в футере`}),`
`,(0,o.jsx)(t.li,{children:`Под аватаром светлый градиент: он виден, если у картинки прозрачный фон`}),`
`]}),`
`,(0,o.jsx)(t.p,{children:`Пропсы:`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`img`}),` — `,(0,o.jsx)(t.code,{children:`IStaticImageData`}),` или `,(0,o.jsx)(t.code,{children:`string`}),`: импорт картинки или адрес. Нет — без аватара`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`title`}),` — имя`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`subtitle`}),` — подпись под именем, необязательна`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`theme`}),` — `,(0,o.jsx)(t.code,{children:`light`}),` | `,(0,o.jsx)(t.code,{children:`dark`}),`, по умолчанию `,(0,o.jsx)(t.code,{children:`dark`}),`: белый текст (для тёмного фона) или тёмный`]}),`
`]}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-tsx`,children:`import { UiProfile } from "sawyer-ui"

import avatar from "./img/avatar.png"

const Author = () => (
  <UiProfile
    img={avatar}
    title="Anton Sergeenkov"
    subtitle="React & Vue Frontend Developer"
    theme="light"
  />
)
`})})]})}function a(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=t(),n()})))()}s();export{a as default};