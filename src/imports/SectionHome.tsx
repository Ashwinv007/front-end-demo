import svgPaths from "./svg-5j6z75ge5e";
import imgImageWFull from "figma:asset/6e885145e797676ff1f3ac8151d7a4b2e674a6c2.png";

function DivAbsolute1() {
  return <div className="absolute bg-[rgba(0,255,255,0.1)] blur-[60px] left-[1375px] rounded-[33554428px] size-[480px] top-[368.93px]" data-name="Div [absolute]" />;
}

function DivAbsolute2() {
  return <div className="absolute bg-[rgba(0,255,136,0.1)] blur-[50px] left-[50px] rounded-[33554428px] size-[360px] top-[63.66px]" data-name="Div [absolute]" />;
}

function DivAbsolute() {
  return (
    <div className="absolute h-[972px] left-0 overflow-clip top-0 w-[1905px]" data-name="Div [absolute]">
      <DivAbsolute1 />
      <DivAbsolute2 />
    </div>
  );
}

function DivAbsolute3() {
  return <div className="absolute blur-[32px] left-0 rounded-[30px] size-[640px] top-0" data-name="Div [absolute]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }} />;
}

function Icon() {
  return (
    <div className="absolute left-[34px] size-[32px] top-[34px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p1f27b5c0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p840b880} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p29564b00} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function DivAbsolute4() {
  return (
    <div className="absolute bg-[#0f8] left-[560px] rounded-[20px] shadow-[0px_0px_30px_0px_rgba(0,255,136,0.5),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0)] size-[100px] top-[-56.34px]" data-name="Div [absolute]">
      <Icon />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[34px] size-[32px] top-[34px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p28e73700} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p29be2880} fill="var(--fill-0, black)" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.pd3e9900} fill="var(--fill-0, black)" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p3b1e3600} fill="var(--fill-0, black)" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1e3a1ef0} fill="var(--fill-0, black)" id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function DivAbsolute5() {
  return (
    <div className="absolute bg-[#0ff] left-[-20px] rounded-[20px] shadow-[0px_0px_30px_0px_rgba(0,255,255,0.5),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0)] size-[100px] top-[521.18px]" data-name="Div [absolute]">
      <Icon1 />
    </div>
  );
}

function ImageWFull() {
  return (
    <div className="absolute h-[424px] left-0 top-0 w-[636px]" data-name="Image [w-full]">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull} />
    </div>
  );
}

function DivRelative2() {
  return (
    <div className="absolute border-2 border-[#1f1f1f] border-solid h-[428px] left-0 overflow-clip rounded-[30px] top-0 w-[640px]" data-name="Div [relative]">
      <ImageWFull />
    </div>
  );
}

function DivRelative1() {
  return (
    <div className="absolute border-2 border-[#1f1f1f] border-solid h-[428px] left-0 overflow-clip rounded-[30px] top-0 w-[640px]" data-name="Div [relative]">
      <DivRelative2 />
    </div>
  );
}

function DivRelative() {
  return (
    <div className="absolute left-[895px] size-[640px] top-[102.48px]" data-name="Div [relative]">
      <DivAbsolute3 />
      <DivAbsolute4 />
      <DivAbsolute5 />
      <DivRelative1 />
    </div>
  );
}

function SpanAnimatePing() {
  return <div className="absolute bg-[#0f8] left-[-14.8px] opacity-1 rounded-[66666608px] size-[29.802px] top-[-14.8px]" data-name="Span [animate-ping]" />;
}

function SpanRelative1() {
  return <div className="absolute bg-[#0f8] left-0 rounded-[33554428px] size-[15px] top-0" data-name="Span [relative]" />;
}

function SpanRelative() {
  return (
    <div className="absolute left-[21px] size-[15px] top-[18.5px]" data-name="Span [relative]">
      <SpanAnimatePing />
      <SpanRelative1 />
    </div>
  );
}

function DivInlineFlex() {
  return (
    <div className="bg-[#111] h-[52px] relative rounded-[33554428px] shrink-0 w-[224.49px]" data-name="Div [inline-flex]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[33554428px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[46px] not-italic text-[#d1d5dc] text-[20px] top-[26px] whitespace-nowrap">
          <p className="leading-[30px]">Available for work</p>
        </div>
        <SpanRelative />
      </div>
    </div>
  );
}

function ParagraphTextGray() {
  return (
    <div className="absolute h-[105px] left-0 top-[190px] w-[720px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[340.516px] pr-[37.109px] relative size-full text-[#99a1af] text-[22.5px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[35px]">{`I craft beautiful, functional web experiences that solve real problems. `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[35px]">{`Specialized in modern web technologies and creating seamless user `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[35px]">interfaces.</p>
        </div>
      </div>
    </div>
  );
}

function Div() {
  return (
    <div className="h-[295px] relative shrink-0 w-[770px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <ParagraphTextGray />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-0 not-italic text-[#d1d5dc] text-[43.4px] top-[134.5px] whitespace-nowrap">
          <p className="leading-[50px]">Full stack Web Developer</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-0 not-italic text-[95.8px] text-white top-[45px] whitespace-nowrap">
          <p>
            <span className="leading-[90px]">{`Hi, I'm `}</span>
            <span className="bg-clip-text leading-[90px] text-[rgba(0,0,0,0)]" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(172.914deg, rgb(0, 255, 136) 0%, rgb(0, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
              Ashwin V
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[40px] size-[20px] top-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p32186a00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3158cb00} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pbb8dfc0} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p30d40500} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function LinkBg00Ff() {
  return (
    <div className="bg-[#0f8] h-[64px] relative rounded-[12.5px] shrink-0 w-[180.02px]" data-name="Link [bg-[#00ff88]]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[70px] not-italic text-[20px] text-black top-[32px] whitespace-nowrap">
          <p className="leading-[30px]">Hire Me</p>
        </div>
        <Icon2 />
      </div>
    </div>
  );
}

function LinkBgTransparent() {
  return (
    <div className="h-[64px] relative rounded-[12.5px] shrink-0 w-[234.8px]" data-name="Link [bg-transparent]">
      <div aria-hidden="true" className="absolute border-2 border-[#0f8] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[51.98px] not-italic text-[#0f8] text-[20px] top-[32.48px] whitespace-nowrap">
          <p className="leading-[30px]">View Projects</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex() {
  return (
    <div className="h-[64px] relative shrink-0 w-[414.82px]" data-name="Div [flex]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-start pr-[1.703px] relative size-full">
        <LinkBg00Ff />
        <LinkBgTransparent />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[20px] size-[20px] top-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pbf3e180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p5272800} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function LinkW() {
  return (
    <div className="bg-[#111] relative rounded-[12.5px] shrink-0 size-[60px]" data-name="Link [w-12]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[20px] size-[20px] top-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.peba4c00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5 7.5H1.66667V17.5H5V7.5Z" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p25677470} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function LinkW1() {
  return (
    <div className="bg-[#111] relative rounded-[12.5px] shrink-0 size-[60px]" data-name="Link [w-12]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute left-[20px] size-[20px] top-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p24d83580} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pd919a80} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function LinkW2() {
  return (
    <div className="bg-[#111] relative rounded-[12.5px] shrink-0 size-[60px]" data-name="Link [w-12]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function DivFlex1() {
  return (
    <div className="h-[80px] relative shrink-0 w-[180px]" data-name="Div [flex]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-start pr-[94.5px] pt-[20px] relative size-full">
        <LinkW />
        <LinkW1 />
        <LinkW2 />
      </div>
    </div>
  );
}

function DivFlex3() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[61.99px] left-[177.25px] rounded-[12.5px] top-[81.98px] w-[142.83px]" data-name="Div [flex]">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[59.7px] text-[#d1d5dc] text-[20px] top-[29.98px]">
        <p className="leading-[30px]">Next.js</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[20px] text-[30px] text-white top-[29.5px]">
        <p className="leading-[40px]">▲</p>
      </div>
    </div>
  );
}

function DivFlex4() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[61.99px] left-0 rounded-[12.5px] top-[81.98px] w-[157.25px]" data-name="Div [flex]">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[67.44px] text-[#d1d5dc] text-[20px] top-[29.98px]">
        <p className="leading-[30px]">Node.js</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[20px] text-[30px] text-white top-[29.5px]">
        <p className="leading-[40px]">🟢</p>
      </div>
    </div>
  );
}

function DivFlex5() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[61.99px] left-[517.27px] rounded-[12.5px] top-0 w-[141.69px]" data-name="Div [flex]">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[67.44px] text-[#d1d5dc] text-[20px] top-[29.98px]">
        <p className="leading-[30px]">React</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[20px] text-[30px] text-white top-[29.5px]">
        <p className="leading-[40px]">⚛️</p>
      </div>
    </div>
  );
}

function DivFlex6() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[61.99px] left-[314.45px] rounded-[12.5px] top-0 w-[182.82px]" data-name="Div [flex]">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[67.44px] text-[#d1d5dc] text-[20px] top-[29.98px]">
        <p className="leading-[30px]">JavaScript</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[20px] text-[30px] text-white top-[29.5px]">
        <p className="leading-[40px]">⚡</p>
      </div>
    </div>
  );
}

function DivFlex7() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[61.99px] left-[163.89px] rounded-[12.5px] top-0 w-[130.57px]" data-name="Div [flex]">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[67.44px] text-[#d1d5dc] text-[20px] top-[29.98px]">
        <p className="leading-[30px]">CSS</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[20px] text-[30px] text-white top-[29.5px]">
        <p className="leading-[40px]">🎨</p>
      </div>
    </div>
  );
}

function DivFlex8() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[61.99px] left-0 rounded-[12.5px] top-0 w-[143.9px]" data-name="Div [flex]">
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[67.44px] text-[#d1d5dc] text-[20px] top-[29.98px]">
        <p className="leading-[30px]">HTML</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[20px] text-[30px] text-white top-[29.5px]">
        <p className="leading-[40px]">🌐</p>
      </div>
    </div>
  );
}

function DivFlex2() {
  return (
    <div className="h-[143.97px] relative shrink-0 w-[770px]" data-name="Div [flex]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative size-full whitespace-nowrap">
        <DivFlex3 />
        <DivFlex4 />
        <DivFlex5 />
        <DivFlex6 />
        <DivFlex7 />
        <DivFlex8 />
      </div>
    </div>
  );
}

function DivPt() {
  return (
    <div className="h-[173.97px] relative shrink-0 w-[770px]" data-name="Div [pt-8]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start pb-[570.547px] pt-[40px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#99a1af] text-[20px] whitespace-nowrap">
          <p className="leading-[30px]">Tech Stack</p>
        </div>
        <DivFlex2 />
      </div>
    </div>
  );
}

function DivSpaceY() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[30px] h-[664.97px] items-start left-0 top-0" data-name="Div [space-y-6]">
      <DivInlineFlex />
      <Div />
      <DivFlex />
      <DivFlex1 />
      <DivPt />
    </div>
  );
}

function DivGrid() {
  return (
    <div className="absolute h-[844.97px] left-[152.5px] top-[103.52px] w-[1600px]" data-name="Div [grid]">
      <DivRelative />
      <DivSpaceY />
    </div>
  );
}

export default function SectionHome() {
  return (
    <div className="relative size-full" data-name="Section [home]">
      <DivAbsolute />
      <DivGrid />
    </div>
  );
}