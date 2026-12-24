(self.webpackChunkwebsite=self.webpackChunkwebsite||[]).push([[400],{9400:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>K});var i=r(2791),a=r(5751),s=r(1187);const o=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 14" width="20" height="14"><rect width="20" height="14" fill="#5c5248"/><rect x="5.05" y="2.75" width="9.9" height="8.5" rx="1.35" fill="#020100"/><rect x="5.05" y="2.9" width="9.9" height="2.15" rx="0.55" fill="#4a3f38" opacity="0.55"/><rect x="5.2" y="3.05" width="9.6" height="0.9" rx="0.35" fill="#8a7b6e" opacity="0.14"/><rect x="5.35" y="9.85" width="9.3" height="1.05" rx="0.35" fill="#1a1410" opacity="0.65"/></svg>')}")`,n=a.ZP.section``,c=a.ZP.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    margin: 44px 0 16px;

    & > h2 {
        margin: 0;
    }
`,p=e=>`\n    font-family: 'Inter', sans-serif;\n    font-size: 12px;\n    font-weight: 400;\n    letter-spacing: 0.1em;\n    text-transform: uppercase;\n    color: ${(0,s.xV)(e)};\n`,d=a.ZP.span`
    ${p}
`,l=a.ZP.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,b=a.ZP.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    ${p}
`,x=a.ZP.span`
    margin: 0 7px;
    opacity: 0.6;
`,h=a.ZP.button`
    ${p}
    background: none;
    border: none;
    padding: 2px 0;
    cursor: pointer;
    color: ${e=>e.$active?e.theme.textColor:(0,s.xV)(e)};
    font-weight: ${e=>e.$active?600:400};
    border-bottom: 1px solid ${e=>e.$active?e.theme.textColor:"transparent"};
    transition: color 0.15s ease;

    &:hover {
        color: ${e=>e.theme.textColor};
    }

    &:focus-visible {
        outline: 2px solid ${e=>e.theme.hyperLink};
        outline-offset: 2px;
    }
`,f=a.ZP.div`
    width: 100%;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
`,m=a.ZP.div`
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-x: contain;
    overscroll-behavior-y: auto;
    touch-action: pan-x pinch-zoom;
    scrollbar-width: thin;
    scrollbar-color: ${e=>"white"===e.theme.textColor?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.18)"}
        transparent;

    background: transparent;

    &::-webkit-scrollbar {
        height: 8px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
        border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
        background: ${e=>"white"===e.theme.textColor?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.18)"};
        border-radius: 4px;
    }
`,g=a.ZP.div`
    display: inline-flex;
    flex-direction: column;
    width: max-content;
    position: relative;
    border-radius: 3px;
    overflow: hidden;
    background: linear-gradient(
        180deg,
        #6b5e52 0%,
        #4a4038 6%,
        #2a221c 18%,
        #1a1510 50%,
        #221c18 82%,
        #3d3530 94%,
        #524840 100%
    );
    box-shadow:
        0 1px 0 rgba(255, 245, 230, 0.09) inset,
        0 -1px 0 rgba(0, 0, 0, 0.35) inset,
        0 12px 28px rgba(0, 0, 0, ${e=>"white"===e.theme.textColor?.52:.18}),
        0 2px 4px rgba(0, 0, 0, 0.25),
        0 0 0 1px rgba(20, 15, 10, 0.65);
    user-select: none;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        pointer-events: none;
        border-radius: inherit;
        opacity: 0.07;
        background-image: repeating-radial-gradient(
            circle at 13% 27%,
            rgba(255, 255, 255, 0.09) 0,
            rgba(255, 255, 255, 0.09) 0.5px,
            transparent 0.6px,
            transparent 2.5px
        );
        mix-blend-mode: overlay;
    }
`,w=a.ZP.div`
    height: 14px;
    width: 100%;
    flex-shrink: 0;
    background-color: #4d433a;
    background-image: ${o};
    background-size: 20px 14px;
    background-repeat: repeat-x;
    background-position: 0 0;
    box-shadow: ${e=>e.$isBottom?"inset 0 -3px 5px rgba(0, 0, 0, 0.5),\n           inset 0 1px 0 rgba(255, 248, 238, 0.06),\n           0 -1px 0 rgba(0, 0, 0, 0.35)":"inset 0 3px 5px rgba(0, 0, 0, 0.5),\n           inset 0 -1px 0 rgba(255, 248, 238, 0.06),\n           0 1px 0 rgba(0, 0, 0, 0.35)"};
`,u=a.ZP.div`
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: stretch;
    background: linear-gradient(
        180deg,
        #2c241c 0%,
        #18120e 45%,
        #1c1612 55%,
        #262018 100%
    );
    box-shadow: inset 0 0 12px rgba(0, 0, 0, 0.35);
`,v=a.ZP.div`
    flex: 0 0 auto;
    width: 198px;
    box-sizing: border-box;
    padding: 8px 7px;
    position: relative;
    z-index: 1;
    transform-origin: center center;
    transition: transform 0.4s cubic-bezier(0.33, 1.4, 0.64, 1), z-index 0s;

    &:hover {
        transform: scale(1.05);
        z-index: 4;
    }

    &:hover img[data-film-grayscale='true'] {
        filter: none;
    }

    @media (max-width: 480px) {
        width: 166px;
        padding: 6px 5px;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
        &:hover {
            transform: none;
        }
    }
`,j=a.ZP.div`
    width: 100%;
    overflow: hidden;
    border-radius: 1px;
    aspect-ratio: 2 / 3;
    background: #030201;
    box-shadow:
        inset 0 0 28px rgba(0, 0, 0, 0.6);
`,y=a.ZP.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    user-select: none;
    -webkit-user-drag: none;
    -webkit-touch-callout: none;
    filter: none;
    transition: filter 0.35s ease;

    &[data-film-grayscale='true'] {
        filter: grayscale(100%);
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`,$=a.ZP.button`
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    padding: 0;
    margin: 0;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    box-sizing: border-box;
    background: conic-gradient(
        from 40deg,
        hsl(350, 88%, 58%),
        hsl(45, 95%, 52%),
        hsl(95, 72%, 46%),
        hsl(195, 82%, 48%),
        hsl(265, 78%, 58%),
        hsl(320, 82%, 54%),
        hsl(350, 88%, 58%)
    );
    box-shadow:
        0 0 0 1px rgba(0, 0, 0, 0.18),
        0 1px 3px rgba(0, 0, 0, 0.22),
        inset 0 0 0 1px rgba(255, 255, 255, 0.28);
    filter: ${e=>e.$grayscaleOn?"grayscale(1)":"none"};
    opacity: ${e=>e.$grayscaleOn?.82:1};
    transition: filter 0.3s ease, opacity 0.3s ease, transform 0.15s ease;

    &:hover {
        transform: scale(1.08);
    }

    &:active {
        transform: scale(0.95);
    }

    &:focus-visible {
        outline: 2px solid ${e=>e.theme.hyperLink};
        outline-offset: 3px;
    }

    &:focus:not(:focus-visible) {
        outline: none;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
        &:hover {
            transform: none;
        }
        &:active {
            transform: none;
        }
    }

    @media (max-width: 768px) {
        width: 22px;
        height: 22px;
    }
`,k=a.ZP.p`
    font-family: 'Inter';
    font-size: 15px;
    color: ${e=>e.theme.textColor};
    opacity: 0.85;
    margin: 8px 0 0 0;
    text-align: center;
`,P=a.ZP.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 48px;

    @media (max-width: 768px) {
        grid-template-columns: minmax(0, 1fr);
    }
`,Z=a.ZP.a`
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid ${s.wD};
    color: inherit;
    text-decoration: none;

    &[href]:hover .project-arrow {
        transform: translateX(3px);
        color: ${e=>e.theme.textColor};
    }
`,C=a.ZP.span`
    flex: none;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${e=>e.$featured?"#fbecc8":"#f4f4f2"};

    img {
        width: 26px;
        height: 26px;
        object-fit: contain;
    }
`,z=a.ZP.span.attrs({className:"project-arrow","aria-hidden":!0})`
    margin-left: auto;
    padding-left: 12px;
    color: ${s.xV};
    opacity: 0.7;
    transition: transform 0.15s ease, color 0.15s ease;
`,_=a.ZP.div`
    font-size: 14.5px;
    font-weight: 500;
    margin-bottom: 3px;
`,I=a.ZP.div`
    font-size: 12.5px;
    line-height: 1.45;
    color: ${s.xV};
`,M=a.ZP.p`
    /* Flex so the line can wrap between entries (each entry itself never breaks). */
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    line-height: 2;
    color: ${s.xV};
    margin: 0;
`,O=a.ZP.a`
    color: inherit;
    text-decoration: none;
    white-space: nowrap;

    b {
        font-weight: 500;
        color: ${e=>e.theme.textColor};
        /* Gap before the description; Socials links have none. */
        margin-right: ${e=>e.$bare?0:"5px"};
    }

    &:hover {
        color: ${e=>e.theme.textColor};
    }
`,N=a.ZP.span`
    white-space: nowrap;
`,S=a.ZP.span`
    margin: 0 9px;
    opacity: 0.6;
`,A=JSON.parse('{"000100.webp":["people","nature"],"000200.webp":["objects"],"000300.webp":["nature"],"000400.webp":["people","nature"],"000500.webp":["objects"],"000600.webp":["nature"],"000601.webp":["objects"],"000700.webp":["people","objects"],"000800.webp":["people","nature"],"000801.webp":["objects"],"000900.webp":["animals"],"000901.webp":["objects","nature"],"001000.webp":["objects"],"001100.webp":["objects"],"001200.webp":["objects"],"001300.webp":["nature"],"001400.webp":["nature"],"001500.webp":["people"],"001600.webp":["objects"],"001700.webp":["objects"],"001800.webp":["people","nature"],"001900.webp":["people"],"002000.webp":["objects"],"002100.webp":["objects","nature"],"002200.webp":["animals"],"002300.webp":["people","objects"],"002400.webp":["objects"],"002500.webp":["animals"],"002600.webp":["objects"],"002700.webp":["people"],"002800.webp":["objects","nature"],"002900.webp":["people","nature"]}');const B=r.p+"static/media/blackjack.9f28c9c3386478704065beaf87d08b9b.svg";const L=r.p+"static/media/dashboard.0d11cdd7e27907b1b7a3859d5d8b145c.svg";const V=r.p+"static/media/football.e80026b620a71d68c02f59c2632d4514.svg";const D=r.p+"static/media/webscraping.44164dab492378c975021879c3bcb1e5.svg";const G=r.p+"static/media/maze.854045791bca60d6eeb1e3f9ec6c5718.svg";var T=r(9660),F=r(934),X=r(184);const E=[{name:"Tennis Arbitrage",text:"Prediction markets trading",icon:F,featured:!0},{name:"NBA Spread Trading",text:"Prediction model for spread trading",icon:T},{name:"Football xG Model",text:"xG modeling",icon:V},{name:"Maze Memory Game",text:"Memorize the path to the finish",icon:G,href:"https://github.com/danielwong83/maze_game"},{name:"Actuarial Dashboard",text:"Mortality and critical-illness statistics for life insurance",icon:L,href:"https://sndw1.shinyapps.io/dashboard/"},{name:"Yahoo Finance Scraper",text:"Current and historic derivative prices, exported to Excel",icon:D,href:"https://github.com/danielwong83/yahoo_finance_scraper"},{name:"4 Player Blackjack",text:"My first OOP project, 21 or bust",icon:B,href:"https://github.com/danielwong83/blackjack"}],U=[{title:"LinkedIn",href:"https://www.linkedin.com/in/daniel-wong83/"},{title:"GitHub",href:"https://github.com/danielwong83"},{title:"Instagram",href:"https://www.instagram.com/sudo_touch_vibes/"},{title:"Lichess",href:"https://lichess.org/@/danielwong4"}],q=[{title:"v1.0",text:"stickman",href:"/#/home_vers_1"},{title:"v2.0",text:"index card",href:"/#/home_vers_2"},{title:"v2.1",text:"name card",href:"/#/home_vers_3"},{title:"v3.0",text:"avatar",href:"/#/home_vers_4"},{title:"Chelsea 21/22",text:"draggable components",href:"/#/chelsea_21_22"},{title:"Chelsea 22/23",text:"team tactics",href:"/#/chelsea"},{title:"Chess",text:"my stats",href:"/#/chess"}],R=r(7002),H=R.keys().sort().map((e=>({fileName:e.replace(/^\.\//,""),src:R(e)}))),J=[{id:"nature",label:"Nature"},{id:"people",label:"People"},{id:"animals",label:"Animals"},{id:"objects",label:"Objects"}],Y=()=>{const e=(0,i.useRef)(null),[t,r]=(0,i.useState)(null),[a,o]=(0,i.useState)(!1),p=(0,i.useMemo)((()=>null==t?H:H.filter((e=>{const r=A[e.fileName];return Array.isArray(r)&&r.includes(t)}))),[t]),d=(0,i.useCallback)((e=>{r((t=>t===e?null:e))}),[]);(0,i.useLayoutEffect)((()=>{const t=e.current;t&&(t.scrollLeft=0,t.scrollTop=0)}),[t]);const P=Math.min(p.length,12),Z=e=>{e.preventDefault()};return(0,X.jsxs)(n,{"aria-label":"Film photography gallery",children:[(0,X.jsxs)(c,{children:[(0,X.jsx)(s.eX,{children:"Gallery"}),(0,X.jsxs)(l,{children:[(0,X.jsx)(b,{role:"group","aria-label":"Photo categories",children:J.map(((e,r)=>{const a=t===e.id;return(0,X.jsxs)(i.Fragment,{children:[r>0&&(0,X.jsx)(x,{"aria-hidden":!0,children:"\xb7"}),(0,X.jsx)(h,{type:"button",$active:a,"aria-pressed":a,onClick:()=>d(e.id),children:e.label})]},e.id)}))}),(0,X.jsx)($,{type:"button","aria-label":a?"Show film strip in color":"Show film strip in grayscale","aria-pressed":a,$grayscaleOn:a,onClick:()=>o((e=>!e))})]})]}),0===p.length?(0,X.jsx)(k,{children:"No photos in this category yet."}):(0,X.jsx)(f,{children:(0,X.jsx)(m,{ref:e,children:(C=p,z=P,_=a,(0,X.jsxs)(g,{onContextMenu:Z,children:[(0,X.jsx)(w,{"aria-hidden":!0}),(0,X.jsx)(u,{"data-film-strip-frames":!0,children:C.map(((e,t)=>{let{src:r,fileName:i}=e;return(0,X.jsx)(v,{children:(0,X.jsx)(j,{onContextMenu:Z,children:(0,X.jsx)(y,{src:r,alt:"","data-film-grayscale":_?"true":void 0,loading:t<z?"eager":"lazy",draggable:!1,onDragStart:Z})})},i)}))}),(0,X.jsx)(w,{"aria-hidden":!0,$isBottom:!0})]}))})})]});var C,z,_},K=()=>(0,X.jsx)(s.q0,{children:(0,X.jsxs)(s.T3,{children:[(0,X.jsx)(s.V1,{children:"About"}),(0,X.jsx)(Y,{}),(0,X.jsxs)(n,{children:[(0,X.jsxs)(c,{children:[(0,X.jsx)(s.eX,{children:"Technical projects"}),(0,X.jsxs)(d,{children:[E.length," projects"]})]}),(0,X.jsx)(P,{children:E.map((e=>{let{name:t,text:r,icon:i,href:a,featured:s}=e;return(0,X.jsxs)(Z,{as:a?"a":"div",href:a,target:a?"_blank":void 0,rel:a?"noopener noreferrer":void 0,children:[(0,X.jsx)(C,{$featured:s,children:(0,X.jsx)("img",{src:i,alt:""})}),(0,X.jsxs)("div",{children:[(0,X.jsx)(_,{children:t}),(0,X.jsx)(I,{children:r})]}),a&&(0,X.jsx)(z,{children:"\u2192"})]},t)}))})]}),(0,X.jsxs)(n,{children:[(0,X.jsx)(c,{children:(0,X.jsx)(s.eX,{children:"Socials"})}),(0,X.jsx)(M,{children:U.map(((e,t,r)=>{let{title:i,href:a}=e;return(0,X.jsxs)(N,{children:[(0,X.jsx)(O,{$bare:!0,href:a,target:"_blank",rel:"noopener noreferrer",children:(0,X.jsx)("b",{children:i})}),t<r.length-1&&(0,X.jsx)(S,{"aria-hidden":!0,children:"\xb7"})]},a)}))})]}),(0,X.jsxs)(n,{children:[(0,X.jsx)(c,{children:(0,X.jsx)(s.eX,{children:"Archives"})}),(0,X.jsx)(M,{children:q.map(((e,t,r)=>{let{title:i,text:a,href:s}=e;return(0,X.jsxs)(N,{children:[(0,X.jsxs)(O,{href:s,children:[(0,X.jsx)("b",{children:i}),a]}),t<r.length-1&&(0,X.jsx)(S,{"aria-hidden":!0,children:"\xb7"})]},s)}))})]})]})})},1187:(e,t,r)=>{"use strict";r.d(t,{wD:()=>s,xV:()=>o,q0:()=>c,T3:()=>p,mr:()=>d,V1:()=>l,sB:()=>b,eX:()=>x,Af:()=>h});var i=r(5751);const a=e=>"white"===e.theme.textColor,s=e=>a(e)?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.1)",o=e=>a(e)?"rgba(255, 255, 255, 0.62)":"#666",n="1150px",c=i.ZP.div`
    background-color: ${e=>e.theme.everyBackground};
    background-image: url(${e=>e.theme.homeBackgroundImage});
    display: flex;
    flex-direction: row;
    height: calc(100vh - 64px);
    overflow-y: auto;
    position: relative;

    @media (max-width: 768px) {
        height: calc(100vh - 64px);
        /* dvh = the visible height, so the browser toolbar can't hide the end of the page. */
        height: calc(100dvh - 64px);
    }
`,p=i.ZP.main`
    width: ${"88%"};
    max-width: ${n};
    margin: 0 auto;
    padding: 36px 0 40px;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
    color: ${e=>e.theme.textColor};
    text-align: left;
    /* Parents are often flex rows: without this the page is stretched to the viewport height and
       its content overflows past the bottom padding, so the padding never shows when scrolled. */
    align-self: flex-start;

    @media (max-width: 768px) {
        /* Generous bottom space on phones, plus the home-indicator inset on notched iPhones. */
        padding: 28px 0 calc(110px + env(safe-area-inset-bottom, 0px));
    }
`,d=i.ZP.header`
    width: ${"88%"};
    max-width: ${n};
    margin: 0 auto;
    padding: 36px 0 0;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
    color: ${e=>e.theme.textColor};
    text-align: left;
    flex: none;

    @media (max-width: 768px) {
        padding-top: 28px;
    }
`,l=i.ZP.h1`
    font-family: 'Inter', sans-serif;
    font-size: 44px;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.15;
    margin: 0 0 8px;
    color: ${e=>e.theme.textColor};

    @media (max-width: 768px) {
        font-size: 34px;
    }
`,b=i.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    margin: 0;
    color: ${o};
`,x=i.ZP.h2`
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${o};
    margin: 44px 0 16px;
`,h=i.ZP.button`
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid ${e=>e.$active?e.theme.textColor:s(e)};
    background: ${e=>e.$active?e.theme.textColor:"transparent"};
    color: ${e=>e.$active?e.theme.everyBackground:e.theme.textColor};
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;

    &:hover {
        border-color: ${e=>e.theme.textColor};
    }

    &:focus-visible {
        outline: 2px solid ${e=>e.theme.hyperLink};
        outline-offset: 2px;
    }
`;i.ZP.div`
    border: 1px solid ${s};
    border-radius: 10px;
    padding: 16px;
    box-sizing: border-box;
`},7002:(e,t,r)=>{var i={"./000100.webp":6067,"./000200.webp":867,"./000300.webp":6796,"./000400.webp":5987,"./000500.webp":4342,"./000600.webp":2385,"./000601.webp":2203,"./000700.webp":4017,"./000800.webp":7333,"./000801.webp":7691,"./000900.webp":7533,"./000901.webp":1176,"./001000.webp":8819,"./001100.webp":644,"./001200.webp":6645,"./001300.webp":3006,"./001400.webp":9186,"./001500.webp":4848,"./001600.webp":1565,"./001700.webp":1224,"./001800.webp":5318,"./001900.webp":4723,"./002000.webp":544,"./002100.webp":1872,"./002200.webp":5810,"./002300.webp":2855,"./002400.webp":8778,"./002500.webp":1235,"./002600.webp":9705,"./002700.webp":9595,"./002800.webp":8316,"./002900.webp":513};function a(e){var t=s(e);return r(t)}function s(e){if(!r.o(i,e)){var t=new Error("Cannot find module '"+e+"'");throw t.code="MODULE_NOT_FOUND",t}return i[e]}a.keys=function(){return Object.keys(i)},a.resolve=s,e.exports=a,a.id=7002},6067:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000100.9f287a34b516f247bca5.webp"},867:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000200.dc5a1d7cbb0658b10835.webp"},6796:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000300.f8244a1eafc6c2923fe7.webp"},5987:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000400.d3a7ddba451fdd337e44.webp"},4342:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000500.4c9a6c6abb4f4d20d2ea.webp"},2385:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000600.d27d52450bcf26402a96.webp"},2203:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000601.d0bc0e78fd0a64c37a12.webp"},4017:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000700.6bfb7c36356b67d3ed3e.webp"},7333:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000800.c07967367ccaa9320b47.webp"},7691:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000801.63fb04b935c03af8addd.webp"},7533:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000900.30f875be4c38fd67990c.webp"},1176:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/000901.2ff08d243430eb178cdf.webp"},8819:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001000.b72401481ce6a93a739e.webp"},644:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001100.42ae76c5df932f52a169.webp"},6645:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001200.69cc324b4b99df434901.webp"},3006:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001300.b88ee8f10eeeb384295e.webp"},9186:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001400.2f6691f164e642f4a638.webp"},4848:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001500.a0a0f1bba003902199c4.webp"},1565:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001600.8b62d99684e740d3dd64.webp"},1224:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001700.c053262b461e55c96e99.webp"},5318:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001800.1df9e4c3019f952a5114.webp"},4723:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/001900.e6ebb45bc661986729c0.webp"},544:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002000.8bc52dbcf2dee862423e.webp"},1872:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002100.04b8c2ed95413d694387.webp"},5810:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002200.2a8b8f6854a7def0dde0.webp"},2855:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002300.dd66581e240415dca824.webp"},8778:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002400.f86aeb415983cdfa1437.webp"},1235:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002500.214b7e912bfab908e679.webp"},9705:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002600.6ed47fbd6af7f06388e6.webp"},9595:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002700.53b5db95581f1c5ea720.webp"},8316:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002800.a6ac6c17104d1c2c9f41.webp"},513:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/002900.7c582c6b2d339d3aa763.webp"},9660:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/nba.fb65b6aa3a203cca2dd7.png"},934:(e,t,r)=>{"use strict";e.exports=r.p+"static/media/tennis.be0db9560c1a48e2683a.png"}}]);
//# sourceMappingURL=400.ac80d060.chunk.js.map