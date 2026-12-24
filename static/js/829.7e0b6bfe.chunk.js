"use strict";(self.webpackChunkwebsite=self.webpackChunkwebsite||[]).push([[829,490],{1829:(e,t,i)=>{i.r(t),i.d(t,{default:()=>b});var o=i(2791),n=i(5751);const a=n.ZP.div`
    background-color: ${e=>e.theme.everyBackground};
    background-image: url(${e=>e.theme.homeBackgroundImage});
    display: flex;
    /* Shared page header on top, the original split layout below it. */
    flex-direction: column;
    height: calc( 100vh - 64px);
    overflow: hidden;
    position: relative;

    @media (max-width: 768px){
        height: calc( 100vh - 64px);
        overflow-y: auto;
    }
`,r=n.ZP.div`
    display: flex;
    flex-direction: row;
    position: relative;
    flex: 1;
    min-height: 0;

    @media (max-width: 768px){
        display: flex;
        flex-direction: column;
        overflow: auto;
    }
`,s=n.ZP.div`
    display: flex;
    flex-direction: column;
    text-align: left;
    width: 100%;
    height: auto;

    @media (max-width: 768px){
        width: 100vw;
        justify-content: center;
        text-align: center;
    }
`,l=n.ZP.div`
    display: flex;
    flex-direction: column;
    text-align: left;
    width: 50vw;
    height: auto;

    /* Desktop: bottom of this block sits level with the bottom of the avatar, i.e. the lower edge
       of the 3D frame (ObjectWrapper: 100px below the content top, 60vh tall). */
    @media (min-width: 769px) {
        position: absolute;
        left: 0;
        top: calc(100px + 60vh);
        transform: translateY(-100%);
    }

    @media (max-width: 768px){
        width: 100vw;
        justify-content: center;
        text-align: center;
    }
`,m=n.ZP.div`
    display: flex;
    flex-direction: column;
    text-align: left;
    width: 50vw;
    justify-content: space-between;
    position: relative;

    @media (max-width: 768px){
        width: 100vw;
        justify-content: center;
        text-align: center;
    }
`,h=n.ZP.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 50vw;
    height: auto;

    @media (max-width: 768px){
        width: 100vw;
        height: auto;
        justify-content: center;
        margin-top: 45px;
        
    }
`,d=n.ZP.div`
    width: 100%;
    height: 100%;
    border-top-left-radius: 100%;
    background-color: ${e=>e.theme.circleColor};
    display: flex;
    position: absolute;
    bottom: 0px;

    @media (max-width: 768px){
        margin-top: 50px;
        position: relative;
    }
`,x=n.ZP.div`
    margin-top: 100px;
    margin-left: 100px;
    width: 35vw;
    height: 60vh;
    border-radius: 25px;

    @media (max-width: 400px){
        margin-top: 0px;
        margin-left: 0px;
        width: 100vw;
        height: 40vh;
    }

    @media (min-width: 401px) and (max-width: 600px){
        margin-top: 0px;
        margin-left: 0px;
        width: 100vw;
        height: 50vh;
    }

    @media (min-width: 601px) and (max-width: 768px){
        margin-top: 0px;
        margin-left: 0px;
        width: 100vw;
    }

`,p=n.ZP.h1`
    font-family: 'Ruthligos';
    font-size: max(9vw, 110px);
    color: ${e=>e.theme.textColor};
    margin: 0;
    /* Top of the signature level with the top of the avatar's head. The camera frames the model
       from the hips up; the head top sits ~14.4% down the 60vh frame, which starts 100px below the
       content top. The script's ink starts ~0.085em below its box. */
    margin-top: calc(100px + 8.64vh - 0.085em);
    /* Leftmost ink (the D's flourish, ~0.44em outside the box) lines up with the page header. */
    margin-left: calc((100vw - min(88vw, 1150px)) / 2 + 0.44em);
    transition: all 1.5s ease-in-out;
    user-select: none;

    &:hover {
        color: ${e=>e.theme.nameHoverColor};
    }

    @media (max-width: 400px){
        font-size: 70px;
        margin: 0;
        margin-top: 25px;
    }

    @media (min-width: 401px) and (max-width: 600px){
        font-size: 90px;
        margin: 0;
        margin-top: 30px;
    }

    @media (min-width: 601px) and (max-width: 768px){
        font-size: 125px;
        margin: 0;
        margin-top: 35px;
    }
`,f=n.ZP.h1`
    font-family: 'Ruthligos';
    font-size: max(6.5vw, 68px);
    color: ${e=>e.theme.textColor};
    margin: 0;
    margin-top: -17%;
    /* Same offset from "Daniel" as before (1% of the half-width column = 0.5vw). */
    margin-left: calc((100vw - min(88vw, 1150px)) / 2 + 0.44 * max(9vw, 110px) + 0.5vw);
    transition: all 1.5s ease-in-out;
    user-select: none;

    &:hover {
        color: ${e=>e.theme.nameHoverColor};
    }

    @media (max-width: 400px){
        font-size: 45px;
        margin: 0;
        margin-top: -70px;
        margin-left: -5%;
    }

    @media (min-width: 401px) and (max-width: 600px){
        font-size: 55px;
        margin: 0;
        margin-top: -90px;
        margin-left: -3%;
    }

    @media (min-width: 601px) and (max-width: 768px){
        font-size: 80px;
        margin: 0;
        margin-top: -120px;
        margin-left: -2%;
    }
`,g=n.ZP.a`
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    font-weight: 500;
    color: ${e=>e.theme.textColor};
    margin: 0;
    /* Same left edge as the shared page header. */
    margin-left: calc((100vw - min(88vw, 1150px)) / 2);
    transition: all 1.5s ease-in-out;
    user-select: none;

    @media (max-width: 400px){
        font-size: 10px;
        margin: 0;
        margin-top: 12px;
    }

    @media (min-width: 401px) and (max-width: 600px){
        font-size: 14px;
        margin: 0;
        margin-top: 15px;
    }

    @media (min-width: 601px) and (max-width: 768px){
        font-size: 18px;
        margin: 0;
        margin-top: 30px;
    }
`,c=n.ZP.a`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    color: ${e=>e.theme.textColor};
    opacity: 0.62;
    margin: 0;
    margin-top: 8px;
    margin-left: calc((100vw - min(88vw, 1150px)) / 2);
    margin-bottom: 0;
    margin-right: 5px;
    transition: all 1.5s ease-in-out;
    user-select: none;

    @media (max-width: 400px){
        font-size: 10px;
        margin: 0;
        margin-top: 15px;
    }

    @media (min-width: 401px) and (max-width: 600px){
        font-size: 14px;
        margin: 0;
        margin-top: 20px;
    }

    @media (min-width: 601px) and (max-width: 768px){
        font-size: 18px;
        margin: 0;
        margin-top: 20px;
    }
`;var w=i(6490),u=i(1187),v=i(184);const y=()=>{try{const e=document.createElement("canvas");return!(!window.WebGLRenderingContext||!e.getContext("webgl2")&&!e.getContext("webgl"))}catch(e){return!1}},b=()=>{const e=(0,o.useMemo)(y,[]);return(0,v.jsxs)(a,{children:[(0,v.jsxs)(u.mr,{children:[(0,v.jsx)(u.V1,{children:"Version 3.0"}),(0,v.jsx)(u.sB,{children:"Landing page \xb7 avatar"})]}),(0,v.jsxs)(r,{children:[(0,v.jsxs)(m,{children:[(0,v.jsxs)(s,{children:[(0,v.jsx)(p,{children:"Daniel"}),(0,v.jsx)(f,{children:"Wong"})]}),(0,v.jsxs)(l,{children:[(0,v.jsx)(g,{children:"GFO-X quantitative analyst"}),(0,v.jsx)(c,{children:"Welcome to my website, feel free to browse around. "})]})]}),(0,v.jsx)(h,{children:(0,v.jsx)(d,{children:(0,v.jsx)(x,{children:e&&(0,v.jsx)(w.default,{})})})})]})]})}},6490:(e,t,i)=>{i.r(t),i.d(t,{default:()=>d});var o=i(2791),n=i(4647),a=i(6484),r=i(3655),s=i(6483),l=i(184);function m(e){let{...t}=e;const i=(0,o.useRef)(),{nodes:n,materials:m,animations:h}=(0,r.L)(a),{actions:d}=(0,s.v)(h,i);return(0,o.useEffect)((()=>{d["Armature|mixamo.com|Layer0"].play()})),(0,l.jsxs)("group",{ref:i,...t,dispose:null,children:[(0,l.jsx)("primitive",{object:n.Hips}),(0,l.jsx)("skinnedMesh",{geometry:n.Wolf3D_Body.geometry,material:m.Wolf3D_Body,skeleton:n.Wolf3D_Body.skeleton}),(0,l.jsx)("skinnedMesh",{geometry:n.Wolf3D_Glasses.geometry,material:m.Wolf3D_Glasses,skeleton:n.Wolf3D_Glasses.skeleton}),(0,l.jsx)("skinnedMesh",{geometry:n.Wolf3D_Hair.geometry,material:m.Wolf3D_Hair,skeleton:n.Wolf3D_Hair.skeleton}),(0,l.jsx)("skinnedMesh",{geometry:n.Wolf3D_Outfit_Bottom.geometry,material:m.Wolf3D_Outfit_Bottom,skeleton:n.Wolf3D_Outfit_Bottom.skeleton}),(0,l.jsx)("skinnedMesh",{geometry:n.Wolf3D_Outfit_Footwear.geometry,material:m.Wolf3D_Outfit_Footwear,skeleton:n.Wolf3D_Outfit_Footwear.skeleton}),(0,l.jsx)("skinnedMesh",{geometry:n.Wolf3D_Outfit_Top.geometry,material:m.Wolf3D_Outfit_Top,skeleton:n.Wolf3D_Outfit_Top.skeleton}),(0,l.jsx)("skinnedMesh",{name:"EyeLeft",geometry:n.EyeLeft.geometry,material:n.EyeLeft.material,skeleton:n.EyeLeft.skeleton,morphTargetDictionary:n.EyeLeft.morphTargetDictionary,morphTargetInfluences:n.EyeLeft.morphTargetInfluences}),(0,l.jsx)("skinnedMesh",{name:"EyeRight",geometry:n.EyeRight.geometry,material:n.EyeRight.material,skeleton:n.EyeRight.skeleton,morphTargetDictionary:n.EyeRight.morphTargetDictionary,morphTargetInfluences:n.EyeRight.morphTargetInfluences}),(0,l.jsx)("skinnedMesh",{name:"Wolf3D_Head",geometry:n.Wolf3D_Head.geometry,material:m.Wolf3D_Skin,skeleton:n.Wolf3D_Head.skeleton,morphTargetDictionary:n.Wolf3D_Head.morphTargetDictionary,morphTargetInfluences:n.Wolf3D_Head.morphTargetInfluences}),(0,l.jsx)("skinnedMesh",{name:"Wolf3D_Teeth",geometry:n.Wolf3D_Teeth.geometry,material:m.Wolf3D_Teeth,skeleton:n.Wolf3D_Teeth.skeleton,morphTargetDictionary:n.Wolf3D_Teeth.morphTargetDictionary,morphTargetInfluences:n.Wolf3D_Teeth.morphTargetInfluences})]})}r.L.preload(a);var h=i(9723);function d(){return(0,l.jsxs)(n.Xz,{camera:{position:[-1,0,4.25],fov:13},children:[(0,l.jsx)("ambientLight",{intensity:1.25}),(0,l.jsx)("ambientLight",{intensity:.1}),(0,l.jsx)("directionalLight",{intensity:.4}),(0,l.jsx)("group",{position:[0,-1.5,0],children:(0,l.jsx)(o.Suspense,{fallback:null,children:(0,l.jsx)(m,{})})}),(0,l.jsx)(h.z,{minPolarAngle:Math.PI/2,maxPolarAngle:Math.PI/2,enableZoom:!1,enablePan:!1})]})}},1187:(e,t,i)=>{i.d(t,{wD:()=>a,xV:()=>r,q0:()=>l,T3:()=>m,mr:()=>h,V1:()=>d,sB:()=>x,eX:()=>p,Af:()=>f});var o=i(5751);const n=e=>"white"===e.theme.textColor,a=e=>n(e)?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.1)",r=e=>n(e)?"rgba(255, 255, 255, 0.62)":"#666",s="1150px",l=o.ZP.div`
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
`,m=o.ZP.main`
    width: ${"88%"};
    max-width: ${s};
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
`,h=o.ZP.header`
    width: ${"88%"};
    max-width: ${s};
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
`,d=o.ZP.h1`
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
`,x=o.ZP.p`
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    margin: 0;
    color: ${r};
`,p=o.ZP.h2`
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${r};
    margin: 44px 0 16px;
`,f=o.ZP.button`
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid ${e=>e.$active?e.theme.textColor:a(e)};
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
    border: 1px solid ${a};
    border-radius: 10px;
    padding: 16px;
    box-sizing: border-box;
`},6484:(e,t,i)=>{e.exports=i.p+"static/media/wave.be4432432836dd4d1abf.gltf"}}]);
//# sourceMappingURL=829.7e0b6bfe.chunk.js.map