import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{n,t as r}from"./Bulb-BRQxaR8J.js";import{t as i}from"./jsx-runtime-DeHZSEgm.js";import{Pa as a,Ru as o,fs as s,nl as c,t as l}from"./icons-2iK3YlNw.js";import"./figma-colors-BXQ1TXYo.js";import{r as u,t as d}from"./Surface-LmcCUBau.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{f=`_white_elxsd_23`,p=`_root_elxsd_28`,m=`_scroller_elxsd_37`,h=`_list_elxsd_45`,g=`_lens_elxsd_52`,_=`_tab_elxsd_63`,v=`_icon_elxsd_106`,y=`_mark_elxsd_118`,b=`_panel_elxsd_130`,x={white:f,root:p,scroller:m,list:h,lens:g,tab:_,icon:v,mark:y,panel:b}})))()}function C({items:e,activeKey:t,defaultActiveKey:n,onChange:i,on:a=`grey`,children:o,className:s,...c}){let[l,u]=(0,w.useState)(n??E(e)),d=t??l,f=(0,w.useId)(),p=(0,w.useRef)(null),[m,h]=(0,w.useState)(null);(0,w.useLayoutEffect)(()=>{let e=p.current;if(!e)return;let t=()=>{let t=e.querySelector(`[data-key="${CSS.escape(d??``)}"]`);h(n=>{if(!t)return null;let r=t.getBoundingClientRect(),i={left:r.left-e.getBoundingClientRect().left,width:r.width};return n&&n.left===i.left&&n.width===i.width?n:i})};t();let n=new ResizeObserver(t);return n.observe(e),e.querySelectorAll(`[role="tab"]`).forEach(e=>n.observe(e)),()=>n.disconnect()},[d,e]);let g=e=>{e!==d&&(t===void 0&&u(e),i?.(e))},_=t=>{let n=e.filter(e=>!e.disabled);if(!n.length)return;let r=n.findIndex(e=>e.key===d),i={ArrowRight:r+1,ArrowLeft:r-1,Home:0,End:n.length-1}[t.key];if(i===void 0)return;t.preventDefault();let a=n[(i+n.length)%n.length];g(a.key),p.current?.querySelector(`[data-key="${CSS.escape(a.key)}"]`)?.focus()},v=e.some(e=>e.key===d&&!e.disabled)?d:E(e);return(0,T.jsxs)(`div`,{...c,className:[x.root,x[a],s].filter(Boolean).join(` `),children:[(0,T.jsx)(`div`,{className:x.scroller,children:(0,T.jsxs)(`div`,{ref:p,className:x.list,role:`tablist`,onKeyDown:_,children:[m&&(0,T.jsx)(`span`,{className:x.lens,style:{left:m.left,width:m.width},"aria-hidden":!0}),e.map(e=>(0,T.jsxs)(`button`,{type:`button`,role:`tab`,"data-key":e.key,id:`${f}-tab-${e.key}`,"aria-selected":e.key===d,"aria-controls":o===void 0?void 0:`${f}-panel`,tabIndex:e.key===v?0:-1,disabled:e.disabled,className:x.tab,onClick:()=>g(e.key),children:[e.icon&&(0,T.jsx)(`span`,{className:x.icon,children:e.icon}),e.label,e.mark&&(0,T.jsx)(`span`,{className:x.mark,children:(0,T.jsx)(r,{kind:`dot`,color:e.mark.color,title:e.mark.text,"aria-label":e.mark.text})})]},e.key))]})}),o!==void 0&&(0,T.jsx)(`div`,{id:`${f}-panel`,role:`tabpanel`,"aria-labelledby":`${f}-tab-${d}`,className:x.panel,children:o})]})}var w,T,E;function D(){return(D=e((()=>{w=t(),n(),S(),T=i(),E=e=>e.find(e=>!e.disabled)?.key,C.__docgenInfo={description:``,methods:[],displayName:`LensTabs`,props:{items:{required:!0,tsType:{name:`Array`,elements:[{name:`LensTabItem`}],raw:`LensTabItem[]`},description:``},activeKey:{required:!1,tsType:{name:`string`},description:``},defaultActiveKey:{required:!1,tsType:{name:`string`},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(key: string) => void`,signature:{arguments:[{type:{name:`string`},name:`key`}],return:{name:`void`}}},description:``},on:{required:!1,tsType:{name:`union`,raw:`'grey' | 'white'`,elements:[{name:`literal`,value:`'grey'`},{name:`literal`,value:`'white'`}]},description:"Фон под вкладками. `grey` (по умолчанию) — страница bg/grey-page-full, плашка белая; `white` — белая подложка, плашка серая.",defaultValue:{value:`'grey'`,computed:!1}},children:{required:!1,tsType:{name:`ReactNode`},description:`Содержимое под вкладками (панель выбранной вкладки). Без children — только ряд вкладок.`}},composes:[`Omit`]}})))()}var O,k,A,j,M;function N(){return(N=e((()=>{O=`_page_mqxem_2`,k=`_grey_mqxem_3`,A=`_white_mqxem_4`,j=`_content_mqxem_7`,M={page:O,grey:k,white:A,content:j}})))()}function P({items:e,on:t=`grey`}){let[n,r]=(0,F.useState)(e.find(e=>!e.disabled)?.key??``),i=e.find(e=>e.key===n)?.label;return(0,I.jsx)(`div`,{className:[M.page,M[t]].join(` `),children:(0,I.jsx)(C,{items:e,activeKey:n,onChange:r,on:t,children:(0,I.jsx)(d,{on:t,children:(0,I.jsxs)(`div`,{className:M.content,children:[`Содержимое вкладки «`,i,`»`]})})})})}var F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{F=t(),l(),u(),D(),N(),I=i(),L=`
Вкладки разделов страницы с иконками. Источник — Figma UI Kit «Практис», страница Tabs: «Вкладки / Линза»
и «Вкладка / Линза». Вкладки лежат на сером фоне страницы, под выбранной — белая плашка; при
переключении она переезжает под новую вкладку и меняет ширину.

Чем отличается от **Tabs**: там вкладки-папки во всю ширину, приклеенные к панели; здесь — отдельный ряд над
содержимым, каждая вкладка по ширине своей подписи.

## Состояния

| Состояние | Подпись | Иконка | Фон |
|---|---|---|---|
| Обычная | text/grey-secondary, 16 Regular | icon/grey-default | нет |
| Ховер | text/black-primary | icon/grey-default | белая плашка на 50% |
| Выбрана | text/black-primary, 16 Medium | icon/accent-default | белая плашка, скругление 12 |
| Неактивна | text/grey-disabled | text/grey-disabled | нет, не нажимается |

## Размеры

| Что | Значение | В Figma |
|---|---|---|
| Высота вкладки | 48 | Fixed |
| Ширина вкладки | по содержимому: поле 20 + иконка 20 + 8 + подпись + 20; без иконки — 20 + подпись + 20 | Hug |
| Подпись | одна строка, не переносится и не сжимается; Inter 16 / 120%, Regular (Large/Normal); у выбранной — Medium 500 (Large/Medium) | Hug |
| Иконка | 20×20, линия 1px | Fixed |
| Метка | точка Bulb 8×8: верх на 10 от верха вкладки, в 4 за последней буквой; вне потока — ширину вкладки не меняет | Absolute, привязка right |
| Плашка выбранной | ровно по вкладке: 48 × ширина вкладки, скругление 12 | — |
| Ряд | по ширине вкладок, между вкладками 4; не поместился — листается вбок | Hug |
| Содержимое под рядом | через 16 | — |

Выбранная вкладка жирнее и поэтому чуть шире: соседи справа немного сдвигаются, плашка подстраивается.

## На белом фоне

\`on="white"\` — вкладки лежат на белой подложке, плашка под выбранной серая (bg/grey-page-full), ховер — она же на 50%.
По общему правилу кита, как у Bubble и Surface: плашка противоположна фону. По умолчанию \`on="grey"\` — серая
страница, белая плашка.

## Движение

| Что | Время |
|---|---|
| Плашка переезжает под выбранную, меняя ширину | .3s, motionDurationSlow, motionEaseInOut |
| Цвет подписи и иконки, фон ховера | .2s, motionDurationMid |

При системной настройке «уменьшить движение» переходы отключаются: плашка сразу встаёт на место.

## Метка

\`mark: { color, text }\` у пункта — точка Bulb в правом верхнем углу подписи: «требуется действие», «есть новое».
\`text\` — всплывающая подсказка и текст для скринридера («12 на согласовании»).

## Клавиатура и ширина

Стрелки ← →, Home, End переключают вкладку и переводят на неё фокус, неактивные пропускаются. Табом в ряд
попадаешь только на выбранную вкладку (WAI-ARIA tabs). Если вкладки не помещаются, ряд листается вбок без полосы
прокрутки и не распирает страницу.

## Содержимое

\`children\` рисуются под вкладками через 16 — панель выбранной вкладки. Без \`children\` — только ряд вкладок.
`,R=[{key:`docs`,label:`Документы`,icon:(0,I.jsx)(s,{}),mark:{color:`orange`,text:`12 на согласовании`}},{key:`info`,label:`Инфо`,icon:(0,I.jsx)(a,{})},{key:`viewer`,label:`Вьювер`,icon:(0,I.jsx)(o,{})},{key:`boards`,label:`Доски`,icon:(0,I.jsx)(c,{}),mark:{color:`green`,text:`2 новых`}}],z={title:`UI Kit/Навигация/LensTabs`,id:`ui-kit-lens-tabs`,component:C,parameters:{layout:`padded`,docs:{description:{component:L}}},tags:[`autodocs`],argTypes:{on:{control:`inline-radio`,options:[`grey`,`white`]},items:{control:!1,table:{category:`Для разработчиков — передаётся из кода`}},children:{control:!1,table:{category:`Для разработчиков — передаётся из кода`}}},args:{items:R,on:`grey`}},B={render:e=>(0,I.jsx)(P,{items:e.items,on:e.on})},V={name:`На белом фоне`,parameters:{docs:{description:{story:'`on="white"` — для вкладок на белой подложке: плашка под выбранной серая, ховер — она же на 50%.'}}},render:()=>(0,I.jsx)(P,{items:R,on:`white`})},H={name:`Неактивная вкладка`,parameters:{docs:{description:{story:"`disabled: true` — вкладка видна, но не нажимается; клавиатура её пропускает."}}},render:()=>(0,I.jsx)(P,{items:[...R,{key:`archive`,label:`Архив`,disabled:!0}]})},U={name:`Без иконок`,parameters:{docs:{description:{story:`Иконка необязательна — без неё вкладка просто короче.`}}},render:()=>(0,I.jsx)(P,{items:[{key:`all`,label:`Все`},{key:`mine`,label:`Мои`,mark:{color:`orange`,text:`3 требуют действия`}},{key:`done`,label:`Завершённые`}]})},W={name:`Не помещаются`,parameters:{docs:{description:{story:`Вкладок больше, чем влезает, — ряд листается вбок (колесо, тачпад, свайп), страницу не распирает.`}}},render:()=>(0,I.jsx)(P,{items:[...R,{key:`remarks`,label:`Замечания`,icon:(0,I.jsx)(s,{})},{key:`schedule`,label:`График работ`,icon:(0,I.jsx)(c,{})},{key:`contracts`,label:`Договоры и допсоглашения`,icon:(0,I.jsx)(s,{})},{key:`archive`,label:`Архив`,icon:(0,I.jsx)(a,{})}]})},G=[`Playground`,`OnWhite`,`Disabled`,`WithoutIcons`,`ManyTabs`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => <Demo items={args.items} on={args.on} />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'На белом фоне',
  parameters: {
    docs: {
      description: {
        story: '\`on="white"\` — для вкладок на белой подложке: плашка под выбранной серая, ховер — она же на 50%.'
      }
    }
  },
  render: () => <Demo items={SECTIONS} on="white" />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Неактивная вкладка',
  parameters: {
    docs: {
      description: {
        story: '\`disabled: true\` — вкладка видна, но не нажимается; клавиатура её пропускает.'
      }
    }
  },
  render: () => <Demo items={[...SECTIONS, {
    key: 'archive',
    label: 'Архив',
    disabled: true
  }]} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Без иконок',
  parameters: {
    docs: {
      description: {
        story: 'Иконка необязательна — без неё вкладка просто короче.'
      }
    }
  },
  render: () => <Demo items={[{
    key: 'all',
    label: 'Все'
  }, {
    key: 'mine',
    label: 'Мои',
    mark: {
      color: 'orange',
      text: '3 требуют действия'
    }
  }, {
    key: 'done',
    label: 'Завершённые'
  }]} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Не помещаются',
  parameters: {
    docs: {
      description: {
        story: 'Вкладок больше, чем влезает, — ряд листается вбок (колесо, тачпад, свайп), страницу не распирает.'
      }
    }
  },
  render: () => <Demo items={[...SECTIONS, {
    key: 'remarks',
    label: 'Замечания',
    icon: <IconDoc />
  }, {
    key: 'schedule',
    label: 'График работ',
    icon: <IconBoard />
  }, {
    key: 'contracts',
    label: 'Договоры и допсоглашения',
    icon: <IconDoc />
  }, {
    key: 'archive',
    label: 'Архив',
    icon: <IconInformation />
  }]} />
}`,...W.parameters?.docs?.source}}}})))()}K();export{H as Disabled,W as ManyTabs,V as OnWhite,B as Playground,U as WithoutIcons,G as __namedExportsOrder,z as default};