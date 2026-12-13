(self.webpackChunkwebsite=self.webpackChunkwebsite||[]).push([[53],{9053:(e,i,t)=>{"use strict";t.r(i),t.d(i,{default:()=>we});var a=t(2791),r=t(5751);const n=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 14" width="20" height="14"><rect width="20" height="14" fill="#5c5248"/><rect x="5.05" y="2.75" width="9.9" height="8.5" rx="1.35" fill="#020100"/><rect x="5.05" y="2.9" width="9.9" height="2.15" rx="0.55" fill="#4a3f38" opacity="0.55"/><rect x="5.2" y="3.05" width="9.6" height="0.9" rx="0.35" fill="#8a7b6e" opacity="0.14"/><rect x="5.35" y="9.85" width="9.3" height="1.05" rx="0.35" fill="#1a1410" opacity="0.65"/></svg>')}")`,o=r.ZP.div`
    background-color: ${e=>e.theme.everyBackground};
    background-image: url(${e=>e.theme.homeBackgroundImage});
    display: flex;
    flex-direction: row;
    height: calc(100vh - 66px);
    overflow-y: auto;
    position: relative;

    @media (max-width: 768px) {
        height: calc(100vh - 65px);
    }
`,s=r.ZP.div`
    display: flex;
    position: relative;
    margin: 0 px;
    margin-top: 2%;
    margin-bottom: 10px;
    flex-direction: column;
    align-items: center;
    text-align: left;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    min-width: 0;
`,d=r.ZP.div`
    display: flex;
    margin-top: 0;
    margin-bottom: 28px;
    flex-direction: column;
    text-align: left;
    width: 80%;
    max-width: 80%;
    margin-left: auto;
    margin-right: auto;
    box-sizing: border-box;
    min-width: 0;

    @media (max-width: 768px) {
        width: 80%;
        max-width: 80%;
    }
`,x=r.ZP.div`
    display: flex;
    justify-content: center;
    width: 100%;
`,p=r.ZP.div`
    display: flex;
    flex-direction: column;
    background: ${e=>e.theme.projectDiv};
    width: 100%;
    max-width: 100%;
    min-width: 0;
    border-radius: 25px;
    padding: 22px 28px 26px 28px;
    box-sizing: border-box;

    @media (max-width: 768px) {
        padding: 18px 20px 22px 20px;
    }
`,c=(0,r.ZP)(p)`
    text-align: left;

    & > p:first-of-type {
        margin-top: 0;
    }
`,h=(0,r.ZP)(p)`
    position: relative;
    overflow: visible;
`,l=r.ZP.section`
    width: 80%;
    max-width: 80%;
    margin-left: auto;
    margin-right: auto;
    padding-bottom: 36px;
    box-sizing: border-box;
    min-width: 0;
`,m=r.ZP.div`
    display: flex;
    justify-content: center;
    width: 100%;
`,g=(r.ZP.div`
    width: 100%;
    overflow-x: hidden;
    overflow-y: auto;
    max-height: min(55vh, 520px);
    contain: paint;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
        display: none;
    }
`,r.ZP.div`
    width: 100%;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
`),f=r.ZP.div`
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
`,b=r.ZP.div`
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
`,w=r.ZP.div`
    height: 14px;
    width: 100%;
    flex-shrink: 0;
    background-color: #4d433a;
    background-image: ${n};
    background-size: 20px 14px;
    background-repeat: repeat-x;
    background-position: 0 0;
    box-shadow: ${e=>e.$isBottom?"inset 0 -3px 5px rgba(0, 0, 0, 0.5),\n           inset 0 1px 0 rgba(255, 248, 238, 0.06),\n           0 -1px 0 rgba(0, 0, 0, 0.35)":"inset 0 3px 5px rgba(0, 0, 0, 0.5),\n           inset 0 -1px 0 rgba(255, 248, 238, 0.06),\n           0 1px 0 rgba(0, 0, 0, 0.35)"};
`,u=r.ZP.div`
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
`,j=r.ZP.div`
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
`,P=r.ZP.div`
    width: 100%;
    overflow: hidden;
    border-radius: 1px;
    aspect-ratio: 2 / 3;
    background: #030201;
    box-shadow:
        inset 0 0 28px rgba(0, 0, 0, 0.6);
`,v=r.ZP.img`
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
`,y=r.ZP.div`
    margin: 0 0 18px 0;
    width: 100%;
    box-sizing: border-box;
`,G=r.ZP.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    justify-content: space-between;

    @media (max-width: 768px) {
        gap: 6px;
    }
`,J=r.ZP.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    flex: 1;
    min-width: 0;

    @media (max-width: 768px) {
        gap: 6px;
    }
`,k=r.ZP.button`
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
`,z=r.ZP.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    user-select: none;
    font-family: 'Inter';
    font-size: 14px;
    font-weight: ${e=>e.$active?600:500};
    color: ${e=>e.theme.textColor};
    padding: 0.35rem 1.1rem;
    min-height: 36px;
    border-radius: 13px;
    box-sizing: border-box;
    margin: 0;
    line-height: 1.2;
    background: ${e=>e.$active?e.theme.projectDiv:"transparent"};
    border: 1px solid
        ${e=>e.$active?"transparent":`${e.theme.hyperLink}45`};
    transition: background 0.2s ease, border-color 0.2s ease, font-weight 0.15s ease;

    &:hover {
        background: ${e=>e.theme.projectDiv};
    }

    &:focus-visible {
        outline: 2px solid ${e=>e.theme.hyperLink};
        outline-offset: 2px;
    }

    &:focus:not(:focus-visible) {
        outline: none;
    }

    @media (max-width: 768px) {
        font-size: 12px;
        padding: 0.28rem 0.75rem;
        min-height: 30px;
        border-radius: 10px;
    }

    @media (max-width: 480px) {
        font-size: 11px;
        padding: 0.22rem 0.62rem;
        min-height: 28px;
        border-radius: 9px;
    }
`,Z=r.ZP.p`
    font-family: 'Inter';
    font-size: 15px;
    color: ${e=>e.theme.textColor};
    opacity: 0.85;
    margin: 8px 0 0 0;
    text-align: center;
`,$=r.ZP.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    grid-auto-rows: 1fr;
    align-items: stretch;
    gap: 24px;
    justify-content: start;
    width: 80%;
    max-width: 80%;
    box-sizing: border-box;
    min-width: 0;
`,_=(0,r.ZP)($)`
    margin: 0px auto 24px;
`,C=r.ZP.div`
    display: flex;
    flex-direction: column;
    background: ${e=>e.theme.projectDiv};
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    border-radius: 25px;
    margin-bottom: 0;
    height: auto;
    align-items: stretch;
    padding: 12px 16px;
    overflow: hidden;
    min-height: 320px;

    @media (max-width: 768px) {
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex: 1 1 100%;
        max-width: 100%;
        min-width: 0;
        width: 100%;
        padding: 12px 10px;
        min-height: auto;
    }
`,A=(0,r.ZP)(C)`
    background: linear-gradient(135deg, #f7df9c 0%, #f5c56b 35%, #f0ad1f 65%, #ffdc73 100%);
    border: 1px solid rgba(0,0,0,0.08);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.25), 0 4px 12px rgba(0,0,0,0.06);
    color: ${e=>e.theme.textColor};
    text-shadow: 0 1px 0 rgba(255,255,255,0.5), 0 1px 2px rgba(0,0,0,0.25);

    @media (max-width: 768px) {
        min-height: 0;
    }
`,N=r.ZP.div`
    display: flex;
    position: relative;
    text-align: left;
    flex-direction: column;
    flex: 1 1 0%;
    min-width: 0;
    padding: 8px 12px 16px 12px;
    justify-content: flex-start;
    align-items: flex-start;

    @media (max-width: 768px) {
        flex: none;
        width: 100%;
        padding-left: 5%;
        padding-right: 4%;
    }
`,O=(0,r.ZP)($)`
    margin: 0 auto;
    padding-bottom: 40px;
`,D=r.ZP.div`
    display: flex;
    height: 160px;
    width: 100%;
    max-width: 100%;
    margin: 12px 0 8px 0;
    border-radius: 12px;
    color: ${e=>e.theme.textColor};
    font-weight: 700;
    align-items: center;
    justify-content: center;
    font-family: 'Policing Market';
    font-size: 40px;
    box-sizing: border-box;
    padding: 8px;

    @media (max-width: 768px) {
        height: 90px;
        font-size: 28px;
    }
`,I=r.ZP.h1`
    font-family: 'Inter';
    font-size: 51px;
    font-weight: 600;
    color: ${e=>e.theme.textColor};
    margin: 0;
    padding-left: 0;
    transition: all 1.5s ease-in-out;

    @media (max-width: 400px) {
        font-size: 35px;
        margin-top: 10px;
    }

    @media (min-width: 401px) and (max-width: 600px) {
        font-size: 40px;
        margin-top: 10px;
    }

    @media (min-width: 601px) and (max-width: 768px) {
        font-size: 45px;
        margin-top: 10px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        font-size: 48px;
        margin-top: 7px;
    }
`,L=(0,r.ZP)(I)`
    margin-bottom: 24px;
`,B=r.ZP.p`
    font-family: 'Inter';
    font-size: 51px;
    color: ${e=>e.theme.textColor};
    margin: 0;
    padding-left: 0;
    transition: all 1.5s ease-in-out;
    font-weight: 600;

    @media (max-width: 400px) {
        font-size: 35px;
        margin-top: 10px;
    }

    @media (min-width: 401px) and (max-width: 600px) {
        font-size: 40px;
        margin-top: 10px;
    }

    @media (min-width: 601px) and (max-width: 768px) {
        font-size: 45px;
        margin-top: 10px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        font-size: 48px;
        margin-top: 7px;
    }
`,M=(0,r.ZP)(B)`
    margin-bottom: 22px;
    margin-left: auto;
    margin-right: auto;
    width: 80%;
    max-width: 80%;
    box-sizing: border-box;
`,S=r.ZP.p`
    font-family: 'Inter';
    font-size: 21px;
    color: ${e=>e.theme.textColor};
    margin-top: 10px;
    margin-bottom: 10px;
    transition: all 1.5s ease-in-out;

    font-style: ${e=>e.italic?"italic":"normal"};
    font-weight: ${e=>e.bold?"bold":"normal"};

    @media (max-width: 400px) {
        font-size: 12px;
        margin-top: 8px;
    }

    @media (min-width: 401px) and (max-width: 600px) {
        font-size: 14px;
        margin-top: 8px;
    }

    @media (min-width: 601px) and (max-width: 768px) {
        font-size: 16px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        font-size: 18px;
    }
`,T=r.ZP.p`
    font-family: 'Inter';
    font-size: 21px;
    color: ${e=>e.theme.textColor};
    margin-top: 0px;
    margin-bottom: 10px;
    margin-left: 10px;
    transition: all 1.5s ease-in-out;

    @media (max-width: 400px) {
        font-size: 12px;
    }

    @media (min-width: 401px) and (max-width: 600px) {
        font-size: 14px;
    }

    @media (min-width: 601px) and (max-width: 768px) {
        font-size: 16px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        font-size: 18px;
    }
`,F=r.ZP.p`
    font-family: 'Inter';
    opacity: 1;
    font-size: 24px;
    color: ${e=>e.theme.textColor};
    text-align: left;
    margin-top: 8px;
    margin-bottom: 12px;
    font-weight: 600;

    transition: all 1.5s ease-in-out;
    width: 100%;
    white-space: normal;
    word-break: break-word;

    @media (max-width: 400px) {
        font-size: 14px;
        margin-top: 10px;
        margin-bottom: 10px;
        white-space: normal;
    }

    @media (min-width: 401px) and (max-width: 600px) {
        font-size: 16px;
        margin-top: 10px;
        margin-bottom: 10px;
    }

    @media (min-width: 601px) and (max-width: 768px) {
        font-size: 18px;
        margin-top: 10px;
        margin-bottom: 10px;
        white-space: normal;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        font-size: 20px;
    }

    @media (min-width: 1001px) and (max-width: 1350px) {
        font-size: 26px;
    }
`,V=r.ZP.p`
    font-family: 'Inter';
    font-size: 19px;
    color: ${e=>e.theme.textColor};
    margin: 0px;
    margin-top: 0px;
    margin-bottom: 15px;
    padding-right: 20px;
    display: flex;

    transition: all 1.5s ease-in-out;

    @media (max-width: 400px) {
        font-size: 9px;
        margin-bottom: 12px;
    }

    @media (min-width: 401px) and (max-width: 600px) {
        font-size: 10px;
        margin-bottom: 12px;
    }

    @media (min-width: 601px) and (max-width: 768px) {
        font-size: 12px;
        margin-bottom: 12px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        font-size: 14px;
    }

    @media (min-width: 1001px) and (max-width: 1350px) {
        font-size: 16px;
    }
`,E=(0,r.ZP)(V)`
    font-style: italic;
`,U=r.ZP.img`
    display: block;
    height: 160px;
    width: auto;
    max-width: 90%;
    margin: 18px auto 8px auto;
    object-fit: contain;
    transition: all 1.5s ease-in-out;
`,R=(0,r.ZP)(U)`
    @media (max-width: 768px) {
        height: 120px;
        margin-top: 10px;
        margin-bottom: 10px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        height: 160px;
    }

    @media (min-width: 1001px) and (max-width: 1350px) {
        height: 160px;
    }
`,Y=(0,r.ZP)(U)`
    @media (max-width: 768px) {
        height: 110px;
        margin-top: 15px;
        margin-bottom: 15px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        height: 110px;
    }

    @media (min-width: 1001px) and (max-width: 1350px) {
        height: 150px;
    }
`,q=(0,r.ZP)(U)`
    @media (max-width: 768px) {
        height: 110px;
        margin-top: 10px;
        margin-bottom: 10px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        height: 110px;
    }

    @media (min-width: 1001px) and (max-width: 1350px) {
        height: 150px;
    }
`,H=(0,r.ZP)(U)`
    @media (max-width: 768px) {
        height: 110px;
        margin-top: 10px;
        margin-bottom: 10px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        height: 110px;
    }

    @media (min-width: 1001px) and (max-width: 1350px) {
        height: 150px;
    }
`,K=(0,r.ZP)(U)`
    @media (max-width: 768px) {
        height: 120px;
        margin-top: 10px;
        margin-bottom: 10px;
    }

    @media (min-width: 769px) and (max-width: 1000px) {
        height: 120px;
    }

    @media (min-width: 1001px) and (max-width: 1350px) {
        height: 150px;
    }
`,Q=r.ZP.img`
    display: block;
    height: 160px;
    width: auto;
    max-width: 90%;
    margin: 18px auto 8px auto;
    object-fit: contain;
    box-sizing: border-box;

    @media (max-width: 768px) {
        height: 120px;
    }
`,W=r.ZP.a`
    display: flex;
    text-decoration: None;
    color: ${e=>e.theme.textColor};

    transition: all 1.5s ease-in-out;
`,X=JSON.parse('{"000100.JPG":["people","nature"],"000200.JPG":["objects"],"000300.JPG":["nature"],"000400.JPG":["people","nature"],"000500.JPG":["objects"],"000600.JPG":["nature"],"000601.JPG":["objects"],"000700.JPG":["people","objects"],"000800.JPG":["people","nature"],"000801.JPG":["objects"],"000900.JPG":["animals"],"000901.JPG":["objects","nature"],"001000.JPG":["objects"],"001100.JPG":["objects"],"001200.JPG":["objects"],"001300.JPG":["nature"],"001400.JPG":["nature"],"001500.JPG":["people"],"001600.JPG":["objects"],"001700.JPG":["objects"],"001800.JPG":["people","nature"],"001900.JPG":["people"],"002000.JPG":["objects"],"002100.JPG":["objects","nature"],"002200.JPG":["animals"],"002300.JPG":["people","objects"],"002400.JPG":["objects"],"002500.JPG":["animals"],"002600.JPG":["objects"],"002700.JPG":["people"],"002800.JPG":["objects","nature"],"002900.JPG":["people","nature"]}');const ee=t.p+"static/media/blackjack.9f28c9c3386478704065beaf87d08b9b.svg";const ie=t.p+"static/media/dashboard.0d11cdd7e27907b1b7a3859d5d8b145c.svg";const te=t.p+"static/media/football.e80026b620a71d68c02f59c2632d4514.svg";const ae=t.p+"static/media/webscraping.44164dab492378c975021879c3bcb1e5.svg";const re=t.p+"static/media/maze.854045791bca60d6eeb1e3f9ec6c5718.svg";const ne=t.p+"static/media/chess-board.8ff910bcd8e57ae9e1f7922c1688665d.svg";var oe=t(2318),se=t(9660),de=t(934),xe=t(184);const pe="https://sndw1.shinyapps.io/dashboard/",ce="https://github.com/danielwong83/blackjack",he="https://github.com/danielwong83/yahoo_finance_scraper",le="https://github.com/danielwong83/maze_game",me=t(7590),ge=me.keys().sort().map((e=>({fileName:e.replace(/^\.\//,""),src:me(e)}))),fe=[{id:"nature",label:"Nature"},{id:"people",label:"People"},{id:"animals",label:"Animals"},{id:"objects",label:"Objects"}],be=()=>{const e=(0,a.useRef)(null),[i,t]=(0,a.useState)(null),[r,n]=(0,a.useState)(!1),o=(0,a.useMemo)((()=>null==i?ge:ge.filter((e=>{const t=X[e.fileName];return Array.isArray(t)&&t.includes(i)}))),[i]),s=(0,a.useCallback)((e=>{t((i=>i===e?null:e))}),[]);(0,a.useLayoutEffect)((()=>{const i=e.current;i&&(i.scrollLeft=0,i.scrollTop=0)}),[i]);const d=Math.min(o.length,12),x=e=>{e.preventDefault()};return(0,xe.jsxs)(l,{"aria-label":"Film photography gallery",children:[(0,xe.jsx)(y,{role:"group","aria-label":"Photo categories",children:(0,xe.jsxs)(G,{children:[(0,xe.jsx)(J,{children:fe.map((e=>{const t=i===e.id;return(0,xe.jsx)(z,{type:"button",$active:t,"aria-pressed":t,onClick:()=>s(e.id),children:e.label},e.id)}))}),(0,xe.jsx)(k,{type:"button","aria-label":r?"Show film strip in color":"Show film strip in grayscale","aria-pressed":r,$grayscaleOn:r,onClick:()=>n((e=>!e))})]})}),(0,xe.jsx)(m,{children:(0,xe.jsx)(h,{children:0===o.length?(0,xe.jsx)(Z,{children:"No photos match this category yet. Choose another category, clear the selection, or add labels in src/data/filmCategories.json."}):(0,xe.jsx)(g,{children:(0,xe.jsx)(f,{ref:e,children:(p=o,c=d,$=r,(0,xe.jsxs)(b,{onContextMenu:x,children:[(0,xe.jsx)(w,{"aria-hidden":!0}),(0,xe.jsx)(u,{"data-film-strip-frames":!0,children:p.map(((e,i)=>{let{src:t,fileName:a}=e;return(0,xe.jsx)(j,{children:(0,xe.jsx)(P,{onContextMenu:x,children:(0,xe.jsx)(v,{src:t,alt:"","data-film-grayscale":$?"true":void 0,loading:i<c?"eager":"lazy",draggable:!1,onDragStart:x})})},a)}))}),(0,xe.jsx)(w,{"aria-hidden":!0,$isBottom:!0})]}))})})})})]});var p,c,$},we=()=>(0,xe.jsx)(o,{children:(0,xe.jsxs)(s,{children:[(0,xe.jsxs)(d,{children:[(0,xe.jsx)(L,{children:"about me"}),(0,xe.jsx)(x,{children:(0,xe.jsxs)(c,{children:[(0,xe.jsx)(S,{bold:!0,children:"my services (use at your own risk):"}),(0,xe.jsxs)(T,{children:["\u2022"," wedding photography on digital film"]}),(0,xe.jsxs)(T,{children:["\u2022"," disney+ show recommendations"]})]})})]}),(0,xe.jsx)(M,{children:"photography"}),(0,xe.jsx)(be,{}),(0,xe.jsx)(M,{children:"technical projects"}),(0,xe.jsxs)(_,{children:[(0,xe.jsxs)(A,{children:[(0,xe.jsx)(W,{href:"/",children:(0,xe.jsx)(R,{src:de})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/",children:"Tennis Arbitrage"})}),(0,xe.jsx)(E,{children:"No Description Available"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/",children:(0,xe.jsx)(R,{src:se})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/",children:" Systematic Spread Trading in the NBA"})}),(0,xe.jsx)(V,{children:"Prediction model for spread trading between Team A and Team B "})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/",children:(0,xe.jsx)(Y,{src:te})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/",children:"Football xG Modelling + Betting"})}),(0,xe.jsx)(V,{children:"xG prediction model for football (soccer) matches"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:le,target:"_blank",rel:"noopener noreferrer",children:(0,xe.jsx)(Y,{src:re})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:le,target:"_blank",rel:"noopener noreferrer",children:"Maze Memory Game"})}),(0,xe.jsx)(V,{children:"A game where you have to have to memorize the path process to reach the finishing point "})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:pe,target:"_blank",rel:"noopener noreferrer",children:(0,xe.jsx)(q,{src:ie})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:pe,target:"_blank",rel:"noopener noreferrer",children:"Actuarial Dashboard"})}),(0,xe.jsx)(V,{children:"A dashboard with relevant actuarial statistics for the life insurance industry, including mortality and critical illness data."})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:he,target:"_blank",rel:"noopener noreferrer",children:(0,xe.jsx)(H,{src:ae})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:he,target:"_blank",rel:"noopener noreferrer",children:"Yahoo Finance Scraper"})}),(0,xe.jsx)(V,{children:"A tool that scrapes Yahoo Finance and finds current and historic prices of financial derivatives, and data can be exported to an excel."})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:ce,target:"_blank",rel:"noopener noreferrer",children:(0,xe.jsx)(K,{src:ee})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:ce,target:"_blank",rel:"noopener noreferrer",children:"BlackJack (4 Players)"})}),(0,xe.jsx)(V,{children:"A recreation of the famous casino game, and one of my first code where OOP was utilised."})]})]})]}),(0,xe.jsx)(M,{children:"archives"}),(0,xe.jsxs)(O,{children:[(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/#/home_vers_1",children:(0,xe.jsx)(D,{children:"V1.0"})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/#/home_vers_1",children:"Landing Page"})}),(0,xe.jsx)(V,{children:"stickman"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/#/home_vers_2",children:(0,xe.jsx)(D,{children:"V2.0"})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/#/home_vers_2",children:"Landing Page"})}),(0,xe.jsx)(V,{children:"index card"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/#/home_vers_3",children:(0,xe.jsx)(D,{children:"V2.1"})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/#/home_vers_3",children:"Landing Page"})}),(0,xe.jsx)(V,{children:"name card"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/#/home_vers_4",children:(0,xe.jsx)(D,{children:"V3.0.1"})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/#/home_vers_4",children:"Landing Page"})}),(0,xe.jsx)(V,{children:"avatar"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/#/chelsea_21_22",children:(0,xe.jsx)(Q,{src:oe.Z})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/#/chelsea_21_22",children:"Chelsea 2021-2022"})}),(0,xe.jsx)(V,{children:"draggable components"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/#/chelsea",children:(0,xe.jsx)(Q,{src:oe.Z})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/#/chelsea",children:"Chelsea"})}),(0,xe.jsx)(V,{children:"my team tactics"})]})]}),(0,xe.jsxs)(C,{children:[(0,xe.jsx)(W,{href:"/#/chess",children:(0,xe.jsx)(Q,{src:ne})}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(F,{children:(0,xe.jsx)(W,{href:"/#/chess",children:"Chess"})}),(0,xe.jsx)(V,{children:"my chess journey"})]})]})]})]})})},7590:(e,i,t)=>{var a={"./000100.JPG":9514,"./000200.JPG":3144,"./000300.JPG":9932,"./000400.JPG":5829,"./000500.JPG":9146,"./000600.JPG":3903,"./000601.JPG":3052,"./000700.JPG":7740,"./000800.JPG":3179,"./000801.JPG":4614,"./000900.JPG":1229,"./000901.JPG":607,"./001000.JPG":5510,"./001100.JPG":6508,"./001200.JPG":522,"./001300.JPG":7485,"./001400.JPG":8146,"./001500.JPG":6893,"./001600.JPG":7393,"./001700.JPG":2514,"./001800.JPG":1265,"./001900.JPG":7672,"./002000.JPG":8057,"./002100.JPG":2633,"./002200.JPG":6536,"./002300.JPG":7487,"./002400.JPG":5411,"./002500.JPG":3381,"./002600.JPG":2105,"./002700.JPG":8317,"./002800.JPG":3406,"./002900.JPG":9071};function r(e){var i=n(e);return t(i)}function n(e){if(!t.o(a,e)){var i=new Error("Cannot find module '"+e+"'");throw i.code="MODULE_NOT_FOUND",i}return a[e]}r.keys=function(){return Object.keys(a)},r.resolve=n,e.exports=r,r.id=7590},9514:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000100.25f7f33edd2b01e0a46d.JPG"},3144:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000200.13c34007042f824051d5.JPG"},9932:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000300.4fffbe570de62b5cb152.JPG"},5829:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000400.4522aac739444e5c35a2.JPG"},9146:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000500.53ebc49c970b3c5251b1.JPG"},3903:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000600.9f662403ed7411e5a977.JPG"},3052:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000601.ebbfa8f5ff86e0d60ca0.JPG"},7740:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000700.bba127ea4d7e8a4e9167.JPG"},3179:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000800.a1dc23e4572d07624c2a.JPG"},4614:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000801.80e05decba99759eafef.JPG"},1229:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000900.bc3a54f4f123078df1d5.JPG"},607:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/000901.d24da1dff461c7a7b5d6.JPG"},5510:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001000.d42f05fb271ddbcc7a6d.JPG"},6508:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001100.1b56b9eb19e6b8baa0d9.JPG"},522:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001200.3044e24502289d4ae62f.JPG"},7485:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001300.e73705f6f757dcf353c7.JPG"},8146:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001400.8829d7d240ce10dfc88d.JPG"},6893:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001500.ff702ab5e5b6b6b116f0.JPG"},7393:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001600.7c2c1f1131540bd2a798.JPG"},2514:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001700.0ef58f50c22df630353b.JPG"},1265:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001800.bf195692548637be4fb1.JPG"},7672:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/001900.eea7d0d20eea07fe0f5b.JPG"},8057:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002000.3e82826a8c4af5237ed3.JPG"},2633:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002100.264c142de9cc8d8416a9.JPG"},6536:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002200.033f9e277d754c506da7.JPG"},7487:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002300.5f9c720a2595b3d90077.JPG"},5411:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002400.133818a9eec5e5006c5c.JPG"},3381:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002500.61d66d8d539e9d552bab.JPG"},2105:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002600.d8a12682adf3bebfe874.JPG"},8317:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002700.e49118c23bc8a2f323b7.JPG"},3406:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002800.044ccc4a1f46a8617c5e.JPG"},9071:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/002900.fab450b881cda1256774.JPG"},9660:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/nba.fb65b6aa3a203cca2dd7.png"},934:(e,i,t)=>{"use strict";e.exports=t.p+"static/media/tennis.be0db9560c1a48e2683a.png"}}]);
//# sourceMappingURL=53.81a0e508.chunk.js.map