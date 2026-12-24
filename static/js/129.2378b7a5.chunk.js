"use strict";(self.webpackChunkwebsite=self.webpackChunkwebsite||[]).push([[129],{2129:(e,t,i)=>{i.r(t),i.d(t,{default:()=>j});var o=i(2791),n=i(3025),r=i(5751);const s=r.ZP.div`
    display: none;

    @media (max-width: 1000px){
        justify-content: center;
        text-align: center;
        align-items: center;
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 10%;
    }
`,a=r.ZP.div`
    background-color: ${e=>e.theme.everyBackground};
    display: flex;
    flex-direction: column;
    height: calc( 100vh - 64px);
    overflow: hidden;

    @media (max-width: 768px){
        height: calc( 100vh - 64px);
    }
`,x=r.ZP.div`
    justify-content: center;
    align-items: center;
    display: flex;
    position: relative;
    overflow: hidden;

    @media (max-width: 1000px){
        display: none;
    }
`,l=r.ZP.div`
    justify-content: center;
    align-items: center;
    position: absolute;
    display: flex;
    flex-direction: row;
`,d=r.ZP.div`
    justify-content: center;
    margin-top: 185px;
    margin-right: 130px;
    position: absolute;
    display: flex;
    flex-direction: row;
`,h=r.ZP.div`
    display: flex;
`,c=r.ZP.div`
    margin-left: 17px;
    margin-top: 30px;
    display: flex;
    flex-direction: column;
    text-align: left;
`,p=r.ZP.h1`
    display: flex;
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    font-weight: 500;
    line-height: 1.5;
    color: ${e=>e.theme.textColor};
    margin: 0 0 8px;
`,f=r.ZP.h1`
    display: flex;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 400;
    color: ${e=>e.theme.textColor};
    opacity: 0.62;
    margin: 0;
`,g=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 45px;
    color: ${e=>e.theme.textColor};
    margin-top: 40px;
`,m=r.ZP.h1`
    font-family: 'Indie Flower';
    color: #00548f;
    margin: 0;
`,y=r.ZP.h1`
    font-family: 'Indie Flower';
    color: #549dc5;
    margin-top: -9px;
`,u=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 170px;
    color: ${e=>e.theme.textColor};
`;var b=i(1187),w=i(184);class v extends o.Component{constructor(){super(...arguments),this.state={isDragging:!1,x:0,y:0}}render(){const e=(new Date).getHours(),t=[{x:400,y:517},{x:452,y:465},{x:504,y:411},{x:556,y:364},{x:608,y:324},{x:660,y:293},{x:713,y:279},{x:765,y:300},{x:817,y:344},{x:869,y:382},{x:921,y:387},{x:973,y:369},{x:1026,y:345},{x:1078,y:315},{x:1130,y:285},{x:1182,y:261},{x:1234,y:244},{x:1286,y:239},{x:1338,y:252},{x:1391,y:282},{x:1443,y:328},{x:1495,y:383},{x:1547,y:447},{x:1600,y:517}],i=t[e].x,o=t[e].y;return(0,w.jsxs)(a,{children:[(0,w.jsxs)(b.mr,{children:[(0,w.jsx)(b.V1,{children:"Version 1.0"}),(0,w.jsx)(b.sB,{children:"Landing page \xb7 stickman"})]}),(0,w.jsxs)(s,{children:[(0,w.jsx)(p,{children:"Sorry, this feature is not supported for this current device. Please use another device to view this feature. "}),(0,w.jsx)(f,{children:"(Works better on laptops and desktops)"})]}),(0,w.jsxs)(x,{children:[(0,w.jsx)(l,{children:(0,w.jsx)(u,{children:"Daniel Wong"})}),(0,w.jsxs)(d,{children:[(0,w.jsx)(h,{children:(0,w.jsx)(g,{children:"Financial Engineering at "})}),(0,w.jsxs)(c,{children:[(0,w.jsx)(m,{children:"Imperial College"}),(0,w.jsx)(y,{children:"London"})]})]}),(0,w.jsx)(n.Hf,{width:2e3,height:1e3,children:(0,w.jsxs)(n.mh,{children:[(0,w.jsxs)(n.ZA,{x:this.state.x,y:this.state.y,draggable:!0,onDragStart:()=>{this.setState({isDragging:!0})},onDragEnd:e=>{this.setState({isDragging:!1,x:e.target.x(),y:e.target.y()})},children:[(0,w.jsx)(n.Cd,{x:i,y:o,radius:5,fill:"black"}),(0,w.jsx)(n.x1,{x:i,y:o,points:[0,0,0,15],stroke:"black"}),(0,w.jsx)(n.x1,{x:i,y:o,points:[0,15,-5,30],stroke:"black"}),(0,w.jsx)(n.x1,{x:i,y:o,points:[0,15,5,30],stroke:"black"}),(0,w.jsx)(n.x1,{x:i,y:o,points:[0,7,-5,13],stroke:"black"}),(0,w.jsx)(n.x1,{x:i,y:o,points:[0,7,5,13],stroke:"black"})]}),(0,w.jsx)(n.x1,{x:0,y:0,points:[400,555,700,310,900,420,1300,270,1600,555],tension:.33,stroke:"#468C26"})]})})]})]})}}const j=v},1187:(e,t,i)=>{i.d(t,{wD:()=>r,xV:()=>s,q0:()=>x,T3:()=>l,mr:()=>d,V1:()=>h,sB:()=>c,eX:()=>p,Af:()=>f});var o=i(5751);const n=e=>"white"===e.theme.textColor,r=e=>n(e)?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.1)",s=e=>n(e)?"rgba(255, 255, 255, 0.62)":"#666",a="1150px",x=o.ZP.div`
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
`,l=o.ZP.main`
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
`,d=o.ZP.header`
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
`,h=o.ZP.h1`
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
`,c=o.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    margin: 0;
    color: ${s};
`,p=o.ZP.h2`
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${s};
    margin: 44px 0 16px;
`,f=o.ZP.button`
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid ${e=>e.$active?e.theme.textColor:r(e)};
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
`;o.ZP.div`
    border: 1px solid ${r};
    border-radius: 10px;
    padding: 16px;
    box-sizing: border-box;
`}}]);
//# sourceMappingURL=129.2378b7a5.chunk.js.map