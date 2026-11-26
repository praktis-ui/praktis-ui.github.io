import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{n,t as r}from"./Table-pH5jJkwb.js";import{t as i}from"./jsx-runtime-DeHZSEgm.js";import{As as a,Qo as o,W as s,t as c}from"./icons-2iK3YlNw.js";import"./figma-colors-BXQ1TXYo.js";import{n as l,r as u}from"./iframe-45yCGTjH.js";import{n as d,r as f}from"./Scrollbar-CFejoGO5.js";import{n as p,t as m}from"./IconButton-sq_AVBIp.js";import{n as h,t as g}from"./Tag-GQadK6_m.js";import{n as _,t as v}from"./TableCellParts-BxG7Lxq9.js";import{i as y,n as b,r as x,t as S}from"./tableExampleData-OPQua0d1.js";function C({children:e}){return(0,E.jsx)(l,{mode:`mob`,children:(0,E.jsx)(`div`,{className:f.xs,style:{width:360,height:740,padding:12,boxSizing:`border-box`,borderRadius:24,background:`var(--bg-grey-page-full)`,boxShadow:`inset 0 0 0 1px var(--grey-330)`},children:e})})}function w(){let[e,t]=(0,T.useState)(k.slice(0,5)),[n,i]=(0,T.useState)(!1);return(0,E.jsx)(C,{children:(0,E.jsx)(r,{columns:A,dataSource:e,pagination:!1,onLoadMore:()=>{i(!0),setTimeout(()=>{t(e=>[...e,...Array.from({length:Math.min(5,18-e.length)},(t,n)=>({...k[(e.length+n)%k.length],key:`s${e.length+n}`}))]),i(!1)},800)},hasMore:e.length<18,loadingMore:n})})}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=t(),c(),u(),p(),d(),h(),n(),_(),y(),E=i(),D={title:`UI Kit/Данные/Table/На телефоне`,id:`ui-kit-table-mobile`,parameters:{layout:`padded`,docs:{description:{component:`
**Table на телефоне** — та же таблица, те же колонки: на телефоне каждая строка становится карточкой. Ничего
дописывать не нужно — кит решает сам (макеты «Исполнительная документация», договоры и ЖВК):

| В таблице | На карточке |
|---|---|
| первая колонка | заголовок (15 Medium) |
| теги статуса (\`Tag\`) | наверху, слева |
| кнопки-иконки (\`IconButton\`, и у первой колонки тоже) | наверху, справа |
| кнопки с текстом (\`FunctionButton\`) | внизу, во всю ширину |
| короткие значения во всех строках (до 16 знаков: даты, числа, «25 м²») | «подпись — значение», по два в ряд |
| длинный текст, теги, файлы | на всю ширину |
| вложенная таблица (\`nestedTable\`) | под карточкой по шеврону, серыми карточками |

Ничего не скрывается. Явно — \`mobile\` у колонки: \`'title' | 'status' | 'actions' | 'footer' | 'full' | 'half'\`.

**Телефон** — ширина окна до 601 или мобильный браузер; от 602 (планшет) таблица обычная. Показать мобильный вид на
большом экране — \`ThemeProvider device="mob"\` (в Storybook — «Устройство» в панели сверху) или \`device="mob"\` у таблицы.

**Страницы** — подгрузка при прокрутке: по \`pagination.pageSize\` строк (по умолчанию 10). Данные с сервера —
\`onLoadMore\` + \`hasMore\` (+ \`loadingMore\`): таблица попросит ещё, когда дочитали до конца.
`}}},tags:[`autodocs`]},O=[`Устройство пешеходных дорожек из тротуарной плитки`,`Полный комплекс строительных работ по устройству внутренних систем отопления и вентиляции, водопровода и канализации`,`Создание детской площадки с современными игровыми элементами`,`Облагораживание водоема с устройством зоны отдыха`,`Установка освещения на территории общественного парка`],k=Array.from({length:23},(e,t)=>({key:`c${t}`,name:O[t%O.length],contractor:[`ИП «Садовод»`,`ООО «СэтлТех»`,`ЗАО «ЭкоСтрой»`,`ООО «СветТех»`][t%4],number:`0${t%9+1}.05.2025 ГП-${[`Пешеход`,`Отделка`,`Детская`,`Водоем`][t%4]}`,work:[`Укладка плитки`,`Установка оборудования`,`Очистка территории`,`Монтаж светильников`][t%4],location:t%3?[`Корпус 1 - Секция 1, 2, 3, 4`]:[`Корпус 1 - Секция 3,4,5`,`Корпус 2 - Секция 1, 2, 3, 4`],status:t%5==1?{text:`Черновик - ИД 0%`,status:`default`}:{text:`В работе - ИД ${t*10%100}%`,status:`processing`}})),A=[{title:`Название договора`,dataIndex:`name`},{title:`Подрядчик`,dataIndex:`contractor`,width:220},{title:`Номер договора`,dataIndex:`number`,width:220},{title:`Вид работ`,dataIndex:`work`,width:220},{title:`Локация`,dataIndex:`location`,width:260,render:e=>(0,E.jsx)(v,{tags:e.map(e=>({key:e,label:e}))})},{title:`Статус`,dataIndex:`status`,width:180,render:e=>(0,E.jsx)(g,{status:e.status,children:e.text})},{key:`actions`,width:120,fixed:`right`,render:()=>(0,E.jsxs)(`span`,{style:{display:`flex`,gap:4},children:[(0,E.jsx)(m,{icon:(0,E.jsx)(a,{}),label:`Копировать`}),(0,E.jsx)(m,{icon:(0,E.jsx)(o,{}),label:`Изменить`}),(0,E.jsx)(m,{variant:`red`,icon:(0,E.jsx)(s,{}),label:`Удалить`})]})}],j={name:`Договоры`,parameters:{docs:{description:{story:`Те же колонки, что у таблицы на компьютере. Статус — наверх, кнопки-иконки — к нему, название — заголовком, остальное — полями; «Локация» с тегами — на всю ширину. 23 договора: по 10, остальные подгружаются при прокрутке.`}}},render:()=>(0,E.jsx)(C,{children:(0,E.jsx)(r,{columns:A,dataSource:k})})},M={name:`Накладные с материалами`,parameters:{docs:{description:{story:`Вложенная таблица: накладная — карточка, по шеврону под ней — карточки материалов (серые). «Подписать», «Исправить» (FunctionButton) — внизу во всю ширину; «Использовано | Остаток» — по два в ряд; документы — во всю ширину.`}}},render:()=>(0,E.jsx)(C,{children:(0,E.jsx)(r,{columns:b,dataSource:S,pagination:!1,expandable:{defaultExpandedRowKeys:[`t1`]},rowHasNested:e=>e.materials.length>0,nestedTable:e=>(0,E.jsx)(r,{columns:x,dataSource:e.materials,pagination:!1})})})},N={name:`Подгрузка с сервера`,parameters:{docs:{description:{story:`Сервер отдаёт по 5: долистали до конца — «Загружаем…», через 0,8 с — ещё 5. Всего 18.`}}},render:()=>(0,E.jsx)(w,{})},P=[`Contracts`,`Nested`,`LoadMore`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Договоры',
  parameters: {
    docs: {
      description: {
        story: 'Те же колонки, что у таблицы на компьютере. Статус — наверх, кнопки-иконки — к нему, название — заголовком, остальное — полями; «Локация» с тегами — на всю ширину. 23 договора: по 10, остальные подгружаются при прокрутке.'
      }
    }
  },
  render: () => <Phone>
      <Table<Contract> columns={CONTRACT_COLUMNS} dataSource={CONTRACTS} />
    </Phone>
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Накладные с материалами',
  parameters: {
    docs: {
      description: {
        story: 'Вложенная таблица: накладная — карточка, по шеврону под ней — карточки материалов (серые). «Подписать», «Исправить» (FunctionButton) — внизу во всю ширину; «Использовано | Остаток» — по два в ряд; документы — во всю ширину.'
      }
    }
  },
  render: () => <Phone>
      <Table<Invoice> columns={INVOICE_COLUMNS} dataSource={INVOICES} pagination={false} expandable={{
      defaultExpandedRowKeys: ['t1']
    }} rowHasNested={r => r.materials.length > 0} nestedTable={r => <Table<Material> columns={MATERIAL_COLUMNS} dataSource={r.materials} pagination={false} />} />
    </Phone>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Подгрузка с сервера',
  parameters: {
    docs: {
      description: {
        story: 'Сервер отдаёт по 5: долистали до конца — «Загружаем…», через 0,8 с — ещё 5. Всего 18.'
      }
    }
  },
  render: () => <ServerDemo />
}`,...N.parameters?.docs?.source}}}})))()}F();export{j as Contracts,N as LoadMore,M as Nested,P as __namedExportsOrder,D as default};