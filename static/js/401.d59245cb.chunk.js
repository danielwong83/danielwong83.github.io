"use strict";(self.webpackChunkwebsite=self.webpackChunkwebsite||[]).push([[401],{8401:(e,t,i)=>{i.r(t),i.d(t,{default:()=>C});var s=i(2791),r=i(5751),n=i(1187);const o=r.ZP.div`
    display: flex;
    flex-direction: column;
    text-align: left;
`,a=r.ZP.div`
    display: flex;
    gap: 8px;
    margin-bottom: 14px;
`,l=r.ZP.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;

    @media (max-width: 900px) {
        max-width: 420px;
    }
`,h=r.ZP.div`
    display: flex;
    flex-direction: column;
    border: 1px solid ${n.wD};
    border-radius: 10px;
    padding: 14px 16px;
    box-sizing: border-box;
`,d=r.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 12.5px;
    font-weight: 400;
    color: ${n.xV};
    margin: 0 0 6px;
`,c=r.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 30px;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: ${e=>e.theme.textColor};
    margin: 0;
`,x=r.ZP.span`
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 500;
    color: ${n.xV};
    margin-top: 6px;
`,p=r.ZP.a`
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    color: ${n.xV};
    margin-top: 14px;
    text-decoration: underline;
    text-underline-offset: 3px;

    &:hover {
        color: ${e=>e.theme.textColor};
    }
`;var g=i(184);const m=function(){const[e,t]=(0,s.useState)("chesscom"),[i,r]=(0,s.useState)(null),[m,f]=(0,s.useState)(null);return(0,s.useEffect)((()=>{fetch("https://lichess.org/api/user/danielwong4").then((e=>e.json())).then((e=>r(e))),fetch("https://api.chess.com/pub/player/danielwong4/stats").then((e=>e.json())).then((e=>f(e.chess_rapid)))}),[]),(0,g.jsxs)(o,{children:[(0,g.jsxs)(a,{children:[(0,g.jsx)(n.Af,{type:"button",$active:"lichess"===e,"aria-pressed":"lichess"===e,onClick:()=>t("lichess"),children:"Lichess"}),(0,g.jsx)(n.Af,{type:"button",$active:"chesscom"===e,"aria-pressed":"chesscom"===e,onClick:()=>t("chesscom"),children:"Chess.com"})]}),"lichess"===e&&i&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(l,{children:[(0,g.jsxs)(h,{children:[(0,g.jsx)(d,{children:"Blitz rating"}),(0,g.jsx)(c,{children:i.perfs.blitz.rating})]}),(0,g.jsxs)(h,{children:[(0,g.jsx)(d,{children:"Puzzle rating"}),(0,g.jsx)(c,{children:i.perfs.puzzle.rating})]})]}),(0,g.jsx)(p,{href:"https://lichess.org/@/danielwong4",target:"_blank",rel:"noopener noreferrer",children:"See full profile \u2192"})]}),"chesscom"===e&&m&&(()=>{const{win:e,loss:t,draw:i}=m.record,s=e+t+i,r=s>0?Math.round(e/s*100):0;return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(l,{children:[(0,g.jsxs)(h,{children:[(0,g.jsx)(d,{children:"Rapid rating"}),(0,g.jsx)(c,{children:m.last.rating})]}),(0,g.jsxs)(h,{children:[(0,g.jsx)(d,{children:"Win rate"}),(0,g.jsxs)(c,{children:[r,"%"]}),(0,g.jsxs)(x,{children:[(0,g.jsxs)("span",{style:{color:"#00DB45"},children:[e,"W"]})," \xb7 ",(0,g.jsxs)("span",{style:{color:"#E30206"},children:[t,"L"]})," \xb7 ",i,"D"]})]})]}),(0,g.jsx)(p,{href:"https://www.chess.com/member/danielwong4",target:"_blank",rel:"noopener noreferrer",children:"See full profile \u2192"})]})})()]})},f=r.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: ${n.xV};
    margin: 0 0 12px;
`,u=r.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: ${n.xV};
    margin: 0;
`,b=r.ZP.iframe`
    display: block;
    width: 100%;
    height: calc(100% - 44px);
    border: 1px solid ${n.wD};
    border-radius: 10px;
    margin: 0;

    /* Phones: size the board to its width (square board plus Lichess's control bar) instead of
       stretching it to a fixed height. */
    @media (max-width: 900px) {
        height: auto;
        aspect-ratio: 7 / 8;
    }
`,w=r.ZP.div`
    height: 100%;
`;class j extends s.Component{constructor(){super(),this.state={data:[]}}componentDidMount(){fetch("https://lichess.org/api/user/danielwong4").then((e=>e.json())).then((e=>{console.log([e]),this.setState({data:[e]})}))}render(){return this.state.data.map((e=>(0,g.jsxs)("div",{children:[1===e.count.playing&&(0,g.jsxs)(w,{children:[(0,g.jsxs)(f,{children:["Currently playing with the ",String(e.playing).split("/")[4]," pieces. "]}),(0,g.jsx)(b,{src:`https://lichess.org/embed/${String(e.playing).split("/")[3]}?theme=blue&bg=light`})]}),0===e.count.playing&&(0,g.jsx)(w,{children:(0,g.jsx)(u,{children:"Currently not in game."})})]})))}}const v=j,y=r.ZP.div`
    display: grid;
    grid-template-columns: 280px minmax(0, 1fr);
    column-gap: 48px;

    @media (max-width: 900px) {
        grid-template-columns: minmax(0, 1fr);
    }
`,$=r.ZP.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 14px;
`,P=r.ZP.div`
    height: min(65vh, 600px);
    ${e=>e.$active?"":"display: none;"}

    @media (max-width: 900px) {
        height: auto;
    }
`,Z=r.ZP.iframe`
    display: block;
    width: 100%;
    height: calc(100% - 44px);
    border: 1px solid ${n.wD};
    border-radius: 10px;
    margin: 0;
    background-image: url(${e=>e.theme.chessFav});

    /* Phones: size the board to its width (square board plus Lichess's control bar) instead of
       stretching it to a fixed height. */
    @media (max-width: 900px) {
        height: auto;
        aspect-ratio: 7 / 8;
    }
`,z=r.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    line-height: 1.5;
    font-weight: 400;
    color: ${n.xV};
    margin: 0 0 12px;
`,k=["Favorite game","Live game"];const C=function(){const[e,t]=(0,s.useState)(0),i=(0,r.Fg)();return(0,g.jsx)(n.q0,{children:(0,g.jsxs)(n.T3,{children:[(0,g.jsx)(n.V1,{children:"Chess"}),(0,g.jsxs)(y,{children:[(0,g.jsxs)("div",{children:[(0,g.jsx)(n.eX,{children:"Stats"}),(0,g.jsx)(m,{})]}),(0,g.jsxs)("div",{children:[(0,g.jsx)(n.eX,{children:"Games"}),(0,g.jsx)($,{role:"tablist",children:k.map(((i,s)=>(0,g.jsx)(n.Af,{type:"button",role:"tab","aria-selected":e===s,$active:e===s,onClick:()=>t(s),children:i},i)))}),(0,g.jsxs)(P,{$active:0===e,children:[(0,g.jsx)(z,{children:"My most accurate game according to the engine: 0 inaccuracies, 0 mistakes, 0 blunders, and an average centipawn loss of 15."}),(0,g.jsx)(Z,{src:i.chessFav,title:"My most accurate game"})]}),(0,g.jsx)(P,{$active:1===e,children:(0,g.jsx)(v,{})})]})]})]})})}},1187:(e,t,i)=>{i.d(t,{wD:()=>n,xV:()=>o,q0:()=>l,T3:()=>h,mr:()=>d,V1:()=>c,sB:()=>x,eX:()=>p,Af:()=>g});var s=i(5751);const r=e=>"white"===e.theme.textColor,n=e=>r(e)?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.1)",o=e=>r(e)?"rgba(255, 255, 255, 0.62)":"#666",a="1150px",l=s.ZP.div`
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
`,h=s.ZP.main`
    width: ${"88%"};
    max-width: ${a};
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
`,d=s.ZP.header`
    width: ${"88%"};
    max-width: ${a};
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
`,c=s.ZP.h1`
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
`,x=s.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    margin: 0;
    color: ${o};
`,p=s.ZP.h2`
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${o};
    margin: 44px 0 16px;
`,g=s.ZP.button`
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid ${e=>e.$active?e.theme.textColor:n(e)};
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
`;s.ZP.div`
    border: 1px solid ${n};
    border-radius: 10px;
    padding: 16px;
    box-sizing: border-box;
`}}]);
//# sourceMappingURL=401.d59245cb.chunk.js.map