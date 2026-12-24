"use strict";(self.webpackChunkwebsite=self.webpackChunkwebsite||[]).push([[353],{757:(e,i,t)=>{t.d(i,{Z:()=>l});var r=t(5751),n=t(3504);const s=r.ZP.nav`
    background: #004495;
    display: flex;
    min-height: 64px;
    box-sizing: border-box;
    border-bottom: 2px solid #dba111;
    padding: 0 1rem;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
`,o=(0,r.ZP)(n.OL)`
    color: #dba111;
    /* Same type as the main navbar's links. */
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: lowercase;
    text-decoration: none;
    /* Same spacing as the Back link on the other archive pages. */
    padding: 0.2rem 0.5rem;
    margin: 0.2rem 0;

    &:hover {
        font-weight: 700;
    }

    @media (max-width: 768px) {
        font-size: 16px;
    }
`,a=r.ZP.img`
    height: 40px;
    padding: 0;
    width: auto;
    margin-right: 1rem;

    @media (max-width: 768px){
        height: 34px;
        margin-right: 0.5rem;
    }

`;var d=t(2318),h=t(184);const l=function(){return(0,h.jsxs)(s,{children:[(0,h.jsx)(o,{to:"/about",children:"Back"}),(0,h.jsx)(a,{src:d.Z})]})}},2353:(e,i,t)=>{t.r(i),t.d(i,{default:()=>T});var r=t(757),n=t(5751),s=t(1187);const o="#111",a="rgba(0, 0, 0, 0.62)",d="rgba(0, 0, 0, 0.12)",h=n.ZP.div`
    display: flex;
    flex-direction: column;
`,l=n.ZP.div`
    background-color: #BEE0ED;
    display: flex;
    flex-direction: row;
    height: calc(100vh - 64px);
    overflow-y: auto;
    position: relative;

    @media (max-width: 768px) {
        height: calc(100vh - 64px);
        height: calc(100dvh - 64px);
    }
`,x=(0,n.ZP)(s.T3)`
    color: ${o};
`,c=(0,n.ZP)(s.V1)`
    color: ${o};
`,p=(0,n.ZP)(s.sB).attrs({as:"div"})`
    color: ${a};
    min-height: 22px;
`,m=(0,n.ZP)(s.eX)`
    color: ${a};
`,g=n.ZP.div`
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    column-gap: 56px;

    @media (max-width: 860px) {
        grid-template-columns: minmax(0, 1fr);
    }
`,f=n.ZP.section``,j=n.ZP.section``,b=n.ZP.div`
    padding: 6px 0;
    border-top: 1px solid ${d};

    &:first-of-type {
        border-top: none;
        padding-top: 0;
    }
`,u=n.ZP.div`
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 5px 0;
`,w=n.ZP.span`
    flex: none;
    width: 28px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    color: ${a};
`,v=n.ZP.span`
    font-size: 15px;
    font-weight: 500;
    color: ${o};
`,P=n.ZP.span`
    font-size: 15px;
`,y=n.ZP.div`
    border: 1px solid ${d};
    border-radius: 10px;
    padding: 14px 16px;
    margin-bottom: 12px;
    background: rgba(255, 255, 255, 0.45);
`,Z=n.ZP.div`
    font-size: 15px;
    font-weight: 500;
    color: ${o};
    margin-bottom: 2px;
`,$=n.ZP.div`
    font-size: 12.5px;
    color: ${a};
    margin-bottom: 6px;
`,k=n.ZP.p`
    font-size: 13.5px;
    line-height: 1.5;
    color: ${o};
    margin: 0;
`;var C=t(2791);const z=n.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    color: rgba(0, 0, 0, 0.62);
    margin: 0;
`;var B=t(2426),M=t.n(B),I=t(184);class D extends C.Component{constructor(){super(),this.state={data:[],time:[]}}componentDidMount(){fetch("https://api.football-data.org/v2/teams/61/matches?status=SCHEDULED",{headers:{"X-Auth-Token":"4c0717bf919645bc80055ad0f039fbeb"}}).then((e=>e.json())).then((e=>{console.log([e.matches[0]]),this.setState({data:[e.matches[0]],time:[e.matches[0].utcDate]})}))}render(){return this.state.data.map((e=>(0,I.jsx)("div",{children:(0,I.jsxs)("div",{children:["Chelsea FC"===e.homeTeam.name?(0,I.jsxs)(z,{children:["Next fixture: ",e.awayTeam.name," (home)"]}):(0,I.jsxs)(z,{children:["Next fixture: ",e.homeTeam.name," (away)"]}),(0,I.jsxs)(z,{children:["Kick-off: ",M()(e.utcDate).format("MMMM Do YYYY, h:mm a")," - "," ",M()(e.utcDate).endOf("hour").fromNow()]})]})},e.id||"next")))}}const S=D,T=()=>(0,I.jsxs)(h,{children:[(0,I.jsx)(r.Z,{}),(0,I.jsx)(l,{children:(0,I.jsxs)(x,{children:[(0,I.jsx)(c,{children:"My Chelsea page"}),(0,I.jsx)(p,{children:(0,I.jsx)(S,{})}),(0,I.jsxs)(g,{children:[(0,I.jsxs)(f,{children:[(0,I.jsx)(m,{children:"Preferred starting XI \xb7 4-3-3"}),(0,I.jsx)(b,{children:(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"GK"}),(0,I.jsx)(v,{children:"Kepa Arrizabalaga"}),(0,I.jsx)(P,{children:"\ud83c\uddea\ud83c\uddf8"})]})}),(0,I.jsxs)(b,{children:[(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"LB"}),(0,I.jsx)(v,{children:"Ben Chilwell"}),(0,I.jsx)(P,{children:"\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f"})]}),(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"CB"}),(0,I.jsx)(v,{children:"Levil Colwill"}),(0,I.jsx)(P,{children:"\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f"})]}),(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"CB"}),(0,I.jsx)(v,{children:"Thiago Silva"}),(0,I.jsx)(P,{children:"\ud83c\udde7\ud83c\uddf7"})]}),(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"RB"}),(0,I.jsx)(v,{children:"Reece James"}),(0,I.jsx)(P,{children:"\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f"})]})]}),(0,I.jsxs)(b,{children:[(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"CM"}),(0,I.jsx)(v,{children:"Enzo Fernandez"}),(0,I.jsx)(P,{children:"\ud83c\udde6\ud83c\uddf7"})]}),(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"CM"}),(0,I.jsx)(v,{children:"Mateo Kova\u010di\u0107"}),(0,I.jsx)(P,{children:"\ud83c\udded\ud83c\uddf7"})]}),(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"CM"}),(0,I.jsx)(v,{children:"Mason Mount"}),(0,I.jsx)(P,{children:"\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f"})]})]}),(0,I.jsxs)(b,{children:[(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"LW"}),(0,I.jsx)(v,{children:"Mykhailo Mudryk"}),(0,I.jsx)(P,{children:"\ud83c\uddfa\ud83c\udde6"})]}),(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"ST"}),(0,I.jsx)(v,{children:"Pierre-Emerick Aubameyang"}),(0,I.jsx)(P,{children:"\ud83c\uddec\ud83c\udde6"})]}),(0,I.jsxs)(u,{children:[(0,I.jsx)(w,{children:"RW"}),(0,I.jsx)(v,{children:"Christian Pulisic"}),(0,I.jsx)(P,{children:"\ud83c\uddfa\ud83c\uddf8"})]})]})]}),(0,I.jsxs)(j,{children:[(0,I.jsx)(m,{children:"Wishful signings \xb7 winter 2023"}),(0,I.jsxs)(y,{children:[(0,I.jsx)(Z,{children:"Christopher Nkunku \ud83c\uddeb\ud83c\uddf7"}),(0,I.jsx)($,{children:"Currently at RB Leipzig"}),(0,I.jsx)(k,{children:"Sources say that it is a done deal. Until Fabrizio says here we go, I will not trust anyone."})]}),(0,I.jsx)(m,{children:"Players I think should leave"}),(0,I.jsxs)(y,{children:[(0,I.jsx)(Z,{children:"Jorginho"}),(0,I.jsx)(k,{children:"Sideways merchant needs to go. Gallagher and Chukwuemeka needs more game time."})]}),(0,I.jsxs)(y,{children:[(0,I.jsx)(Z,{children:"Hakim Ziyech"}),(0,I.jsx)(k,{children:"Is he still in the squad?"})]})]})]})]})})]})},1187:(e,i,t)=>{t.d(i,{wD:()=>s,xV:()=>o,q0:()=>d,T3:()=>h,mr:()=>l,V1:()=>x,sB:()=>c,eX:()=>p,Af:()=>m});var r=t(5751);const n=e=>"white"===e.theme.textColor,s=e=>n(e)?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.1)",o=e=>n(e)?"rgba(255, 255, 255, 0.62)":"#666",a="1150px",d=r.ZP.div`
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
`,h=r.ZP.main`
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
`,l=r.ZP.header`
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
`,x=r.ZP.h1`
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
`,c=r.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    margin: 0;
    color: ${o};
`,p=r.ZP.h2`
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${o};
    margin: 44px 0 16px;
`,m=r.ZP.button`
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
`;r.ZP.div`
    border: 1px solid ${s};
    border-radius: 10px;
    padding: 16px;
    box-sizing: border-box;
`}}]);
//# sourceMappingURL=353.f285ad37.chunk.js.map