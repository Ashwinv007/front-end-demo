import svgPaths from "./svg-ke8q74bfc8";

function DivFlex() {
  return (
    <div className="h-[50px] relative shrink-0 w-[759px]" data-name="Div [flex]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[0.5px] not-italic text-[25px] text-white top-[24.34px] whitespace-nowrap">
          <p className="leading-[35px]">Ashwin V</p>
        </div>
      </div>
    </div>
  );
}

function ParagraphTextGray() {
  return (
    <div className="h-[60px] relative shrink-0 w-[759px]" data-name="Paragraph [text-gray-400]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[21269.438px] pr-[46.219px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`Creating beautiful, functional web experiences that make a difference. Let's build `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">something amazing together.</p>
        </div>
      </div>
    </div>
  );
}

function Icon() {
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
        <Icon />
      </div>
    </div>
  );
}

function Icon1() {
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
        <Icon1 />
      </div>
    </div>
  );
}

function Icon2() {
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
        <Icon2 />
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

function Div() {
  return (
    <div className="h-[160px] relative shrink-0 w-[759px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start pb-[21179.438px] relative size-full">
        <DivFlex />
        <ParagraphTextGray />
        <DivFlex1 />
      </div>
    </div>
  );
}

function ParagraphTextGray1() {
  return <div className="absolute h-[25px] left-[272.48px] top-[45px] w-[214.04px]" data-name="Paragraph [text-gray-400]" />;
}

function DivFlex2() {
  return (
    <div className="absolute h-[70px] left-0 top-[31px] w-[759px]" data-name="Div [flex]">
      <ParagraphTextGray1 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[190px] not-italic text-[#99a1af] text-[17.5px] top-[47.5px] whitespace-nowrap">
        <p className="leading-[25px]">{`Made with  Next.JS, TypeScript and  Postgres`}</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[224.22px] not-italic text-[#99a1af] text-[17.5px] top-[12px] whitespace-nowrap">
        <p className="leading-[25px]">© 2026 Ashwin V. All rights reserved.</p>
      </div>
    </div>
  );
}

function DivBorderT() {
  return (
    <div className="h-[151px] relative shrink-0 w-[759px]" data-name="Div [border-t]">
      <div aria-hidden="true" className="absolute border-[#1f1f1f] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivFlex2 />
      </div>
    </div>
  );
}

function DivGrid() {
  return (
    <div className="h-[492px] relative shrink-0 w-[759px]" data-name="Div [grid]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[60px] items-start pb-[21072.438px] relative size-full">
        <Div />
        <DivBorderT />
      </div>
    </div>
  );
}

function DivMaxW7Xl() {
  return (
    <div className="absolute h-[383px] left-[30px] top-[59.96px] w-[759px]" data-name="Div [max-w-7xl]">
      <div className="content-stretch flex flex-col items-start pb-[21159.438px] relative size-full">
        <DivGrid />
      </div>
    </div>
  );
}

export default function FooterBg() {
  return (
    <div className="bg-[#050505] border-[#1f1f1f] border-solid border-t relative size-full" data-name="Footer [bg-[#050505]]">
      <DivMaxW7Xl />
    </div>
  );
}