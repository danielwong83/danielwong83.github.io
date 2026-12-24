"use strict";(self.webpackChunkwebsite=self.webpackChunkwebsite||[]).push([[0],{1e3:(e,i,t)=>{t.r(i),t.d(i,{default:()=>L});var n=t(2791),r=t(5751),o=t(4139);const s=r.ZP.div`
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
`,l=r.ZP.div`
    justify-content: center;
    align-items: center;
    display: flex;
    position: relative;
    margin-top: 30vh;

    @media (max-width: 1000px){
        display: none;
    }

`,d=r.ZP.div`
    background-color: #fffcf4;
    justify-content: center;
    align-items: center;
    display: flex;
`,x=(0,r.ZP)(o.animated.div)`
    display: flex;
    align-items: center;
    height: 100%;
    width: auto;
    justify-content: center;
`,c=(0,r.ZP)(o.animated.div)`
    display: inline-block;
    background: #f7f7f7;
    border-radius: 10px;
    position: absolute;
    backdrop-filter: blur(10px);
    box-shadow: ${e=>e.theme.homeshadow};
    background-clip: border-box;
    height: 400px;
    width: 750px;
`,h=r.ZP.div`
    border-radius: 50%;
    background: ${e=>e.theme.everyBackground};
    width: 25px;
    height: 25px;
    border: 1px solid black;
    margin-top: 15px;
    margin-left: 20px;

`,p=r.ZP.div`
    border-radius: 50%;
    background: ${e=>e.theme.everyBackground};
    width: 25px;
    height: 25px;
    border: 1px solid black;
    margin-top: 15px;
    margin-left: 700px;

`,f=r.ZP.div`
    display: absolute;
    flex-direction: row;
`,g=r.ZP.div`
    margin-top: 20px;
`,m=r.ZP.div`
    margin-top: 30px;
`,u=r.ZP.hr`
    color: #f00;
    background-color: #f00;
    height: 2px;
`,j=r.ZP.hr`
    color: #001375;
    background-color: rgba(0, 67, 239, 0.24);
    height: 1px;
`,b=r.ZP.div`
    justify-content: center;
    display: flex;
    flex-direction: row;
    margin: 0px;
    margin-top: -40px;
    margin-left: -80px;
    margin-bottom: 60px;
    user-select: none;
`,y=r.ZP.div`
    margin-left: 17px;
    display: flex;
    flex-direction: column;
    text-align: left;
`,w=r.ZP.h1`
    display: flex;
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    font-weight: 500;
    line-height: 1.5;
    color: ${e=>e.theme.textColor};
    margin: 0 0 8px;
`,v=r.ZP.h1`
    display: flex;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 400;
    color: ${e=>e.theme.textColor};
    opacity: 0.62;
    margin: 0;
`,P=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 35px;
    color: rgba(179,97,122,1);
    margin: 0px;
    margin-top: 10px;
`,k=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 35px;
    color: #00548f;
    margin: 0px;
    margin-top: 10px;
`,Z=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 35px;
    color: #549dc5;
    margin-top: -17px;
`,$=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 130px;
    color: rgba(87,92,133,1);
    margin: 0px;
    margin-top: -305px;
    user-select: none;
`,z=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 45px;
    color: black;
    margin: 0px;
    margin-top: -250px;
    margin-left: -200px;
    user-select: none;
    justify-content: center;
    display: flex;
    transform: rotate(-30deg);
`,I=r.ZP.h1`
    font-family: 'Indie Flower';
    font-size: 13px;
    color: black;
    margin: 0px;
    margin-top: 180px;
    margin-left: 490px;
    user-select: none;
    justify-content: center;
    display: flex;
`;var C=t(1187),B=t(184);const F=(e,i)=>[-(i-window.innerHeight/2)/20,(e-window.innerWidth/2)/20,1.1],Y=(e,i,t)=>`perspective(600px) rotateX(${e}deg) rotateY(${i}deg) scale(${t})`,L=()=>{const[e,i]=(0,n.useState)(!1),[t,r]=(0,o.useSpring)((()=>({xys:[0,0,1],config:{mass:7,tension:250,friction:50}}))),{transform:L,opacity:S}=(0,o.useSpring)({opacity:e?1:0,transform:`perspective(700px) rotateY(${e?180:0}deg)`,config:{mass:4,tension:500,friction:50}});return(0,B.jsxs)(a,{children:[(0,B.jsxs)(C.mr,{children:[(0,B.jsx)(C.V1,{children:"Version 2.0"}),(0,B.jsx)(C.sB,{children:"Landing page \xb7 index card"})]}),(0,B.jsxs)(s,{children:[(0,B.jsx)(w,{children:"Sorry, this feature is not supported for this current device. Please use another device to view this feature. "}),(0,B.jsx)(v,{children:"(Works better on laptops and desktops)"})]}),(0,B.jsx)(l,{children:(0,B.jsx)(d,{children:(0,B.jsxs)(x,{onClick:()=>i((e=>!e)),onMouseMove:e=>{let{clientX:i,clientY:t}=e;return r({xys:F(i,t)})},onMouseLeave:()=>r({xys:[0,0,1]}),style:{transform:t.xys.interpolate(Y)},children:[(0,B.jsxs)(c,{style:{opacity:S.to((e=>1-e)),transform:L},children:[(0,B.jsx)(h,{}),(0,B.jsxs)(f,{children:[(0,B.jsx)(g,{children:(0,B.jsx)(u,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})})]}),(0,B.jsx)($,{children:"Daniel Wong"}),(0,B.jsxs)(b,{children:[(0,B.jsx)(P,{children:"Financial Engineering at "}),(0,B.jsxs)(y,{children:[(0,B.jsx)(k,{children:"Imperial College"}),(0,B.jsx)(Z,{children:"London"})]})]})]}),(0,B.jsxs)(c,{style:{opacity:S,transform:L,rotateY:"180deg"},children:[(0,B.jsx)(p,{}),(0,B.jsxs)(f,{children:[(0,B.jsx)(g,{children:(0,B.jsx)(u,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})}),(0,B.jsx)(m,{children:(0,B.jsx)(j,{})})]}),(0,B.jsx)(z,{children:"HEYY! \ud83d\ude21 flip me back"}),(0,B.jsx)(I,{children:'"Who\'s your worm guy?" - Creed Bratton'})]})]})})})]})}},1187:(e,i,t)=>{t.d(i,{wD:()=>o,xV:()=>s,q0:()=>l,T3:()=>d,mr:()=>x,V1:()=>c,sB:()=>h,eX:()=>p,Af:()=>f});var n=t(5751);const r=e=>"white"===e.theme.textColor,o=e=>r(e)?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.1)",s=e=>r(e)?"rgba(255, 255, 255, 0.62)":"#666",a="1150px",l=n.ZP.div`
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
`,d=n.ZP.main`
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
`,x=n.ZP.header`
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
`,c=n.ZP.h1`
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
`,h=n.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    margin: 0;
    color: ${s};
`,p=n.ZP.h2`
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${s};
    margin: 44px 0 16px;
`,f=n.ZP.button`
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid ${e=>e.$active?e.theme.textColor:o(e)};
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
`;n.ZP.div`
    border: 1px solid ${o};
    border-radius: 10px;
    padding: 16px;
    box-sizing: border-box;
`}}]);
//# sourceMappingURL=0.a4656875.chunk.js.map