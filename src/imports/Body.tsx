import svgPaths from "./svg-v1rkyese11";
import imgImageWFull from "figma:asset/c48b81fbd4b04dc579f191df58e19d11055dc268.png";
import imgImageWFull1 from "figma:asset/6e885145e797676ff1f3ac8151d7a4b2e674a6c2.png";
import imgImageWFull2 from "figma:asset/d84ed7b07a59a26a6ccb4accde185363791502f5.png";
import imgImageWFull3 from "figma:asset/5faaf628f75610cf44034156256ad3d6bcf8fe7e.png";
import imgImageWFull4 from "figma:asset/48ff22a4701b05cd4730455645d7575619bcda8c.png";
import imgImageWFull5 from "figma:asset/7afa4f3172f0807614cd315ca16042853b5f9aa9.png";

function DivW7() {
  return <div className="absolute h-[5px] left-[750px] top-[120px] w-[100px]" data-name="Div [w-20]" />;
}

function DivTextCenter() {
  return (
    <div className="h-[125px] relative shrink-0 w-[1600px]" data-name="Div [text-center]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivW7 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[630.44px] not-italic text-[59.4px] text-white top-[69.5px] whitespace-nowrap">
          <p>
            <span className="leading-[60px]">{`Get In `}</span>
            <span className="bg-clip-text leading-[60px] text-[rgba(0,0,0,0)]" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(170.433deg, rgb(0, 255, 136) 0%, rgb(0, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
              Touch
            </span>
          </p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[748.91px] not-italic text-[#0f8] text-[20px] top-[15px] tracking-[1px] uppercase whitespace-nowrap">
          <p className="leading-[30px]">Contact</p>
        </div>
      </div>
    </div>
  );
}

function ParagraphTextGray() {
  return (
    <div className="h-[99px] relative shrink-0 w-[770px]" data-name="Paragraph [text-gray-400]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[9560.984px] pr-[14.672px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`I'm always open to discussing new projects, creative ideas, or opportunities to be part `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`of your vision. Feel free to reach out through the contact form or connect with me `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">directly.</p>
        </div>
      </div>
    </div>
  );
}

function Div1() {
  return (
    <div className="h-[144px] relative shrink-0 w-[770px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20.5px] items-start pb-[9430.984px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[34.7px] text-white whitespace-nowrap">
          <p className="leading-[45px]">{`Let's Work Together`}</p>
        </div>
        <ParagraphTextGray />
      </div>
    </div>
  );
}

function Div2() {
  return (
    <div className="absolute h-[55px] left-[101px] top-[23.5px] w-[215.99px]" data-name="Div">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[0.5px] items-start leading-[0] not-italic pb-[9724.484px] relative size-full whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0 text-[#99a1af] text-[17.5px]">
          <p className="leading-[25px]">Email</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[20px] text-white">
          <p className="leading-[30px]">ashwinv7527@gmail.com</p>
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[18px] size-[24px] top-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p9c60400} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2bf8f980} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DivW() {
  return (
    <div className="absolute left-[21px] rounded-[12.5px] size-[60px] top-[21px]" data-name="Div [w-12]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon />
    </div>
  );
}

function LinkFlex() {
  return (
    <div className="bg-[#111] h-[102px] relative rounded-[20.5px] shrink-0 w-[770px]" data-name="Link [flex]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Div2 />
        <DivW />
      </div>
    </div>
  );
}

function Div3() {
  return (
    <div className="absolute h-[55px] left-[101px] top-[23.5px] w-[165.15px]" data-name="Div">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[0.5px] items-start leading-[0] not-italic pb-[9856.484px] relative size-full whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0 text-[#99a1af] text-[17.5px]">
          <p className="leading-[25px]">Phone</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[20px] text-white">
          <p className="leading-[30px]">+91 8078514587</p>
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[18px] size-[24px] top-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3a2d4980} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DivW1() {
  return (
    <div className="absolute left-[21px] rounded-[12.5px] size-[60px] top-[21px]" data-name="Div [w-12]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon1 />
    </div>
  );
}

function LinkFlex1() {
  return (
    <div className="bg-[#111] h-[102px] relative rounded-[20.5px] shrink-0 w-[770px]" data-name="Link [flex]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Div3 />
        <DivW1 />
      </div>
    </div>
  );
}

function Div4() {
  return (
    <div className="absolute h-[55px] left-[101px] top-[23.5px] w-[166.74px]" data-name="Div">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[0.5px] items-start leading-[0] not-italic pb-[9988.484px] relative size-full whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0 text-[#99a1af] text-[17.5px]">
          <p className="leading-[25px]">Location</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[20px] text-white">
          <p className="leading-[30px]">Trivandrum, Kerala, India</p>
        </div>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[18px] size-[24px] top-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p27c543b0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2d59bff0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DivW2() {
  return (
    <div className="absolute left-[21px] rounded-[12.5px] size-[60px] top-[21px]" data-name="Div [w-12]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon2 />
    </div>
  );
}

function LinkFlex2() {
  return (
    <div className="bg-[#111] h-[102px] relative rounded-[20.5px] shrink-0 w-[770px]" data-name="Link [flex]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Div4 />
        <DivW2 />
      </div>
    </div>
  );
}

function DivSpaceY() {
  return (
    <div className="h-[306px] relative shrink-0 w-[770px]" data-name="Div [space-y-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[30px] items-start pb-[9670.984px] relative size-full">
        <LinkFlex />
        <LinkFlex1 />
        <LinkFlex2 />
      </div>
    </div>
  );
}

function DivSpaceY2() {
  return (
    <div className="relative shrink-0 size-[770px]" data-name="Div [space-y-8]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[40px] items-start pb-[9210.484px] relative size-full">
        <Div1 />
        <DivSpaceY />
      </div>
    </div>
  );
}

function InputName() {
  return (
    <div className="bg-[#0a0a0a] h-[62px] relative rounded-[12.5px] shrink-0 w-[688px]" data-name="Input [name]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
    </div>
  );
}

function Div5() {
  return (
    <div className="h-[92px] relative shrink-0 w-[688px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start pb-[9609.469px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#99a1af] text-[20px] whitespace-nowrap">
          <p className="leading-[30px]">Your Name</p>
        </div>
        <InputName />
      </div>
    </div>
  );
}

function InputEmail() {
  return (
    <div className="bg-[#0a0a0a] h-[62px] relative rounded-[12.5px] shrink-0 w-[688px]" data-name="Input [email]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
    </div>
  );
}

function Div6() {
  return (
    <div className="h-[92px] relative shrink-0 w-[688px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start pb-[9741.469px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#99a1af] text-[20px] whitespace-nowrap">
          <p className="leading-[30px]">Email Address</p>
        </div>
        <InputEmail />
      </div>
    </div>
  );
}

function TextareaMessage() {
  return (
    <div className="bg-[#0a0a0a] h-[212px] relative rounded-[12.5px] shrink-0 w-[688px]" data-name="Textarea [message]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[20px] not-italic overflow-hidden text-[18.6px] text-[rgba(255,255,255,0.66)] text-ellipsis top-[34.02px] w-[686px] whitespace-nowrap">
          <p className="leading-[24px] overflow-hidden">Tell me about your project...</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
    </div>
  );
}

function Div7() {
  return (
    <div className="h-[242px] relative shrink-0 w-[688px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start pb-[9723.469px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#99a1af] text-[20px] whitespace-nowrap">
          <p className="leading-[30px]">Your Message</p>
        </div>
        <TextareaMessage />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[262.28px] size-[20px] top-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_1155)" id="Icon">
          <path d={svgPaths.p7de2100} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p31491280} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_1_1155">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ButtonWFull() {
  return (
    <div className="bg-[#0f8] h-[60px] relative rounded-[12.5px] shrink-0 w-[688px]" data-name="Button [w-full]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[292.28px] not-italic text-[20px] text-black top-[30px] whitespace-nowrap">
          <p className="leading-[30px]">Send Message</p>
        </div>
        <Icon3 />
      </div>
    </div>
  );
}

function FormSpaceY() {
  return (
    <div className="h-[486px] relative shrink-0 w-[688px]" data-name="Form [space-y-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[30px] items-start pb-[9609.469px] relative size-full">
        <Div5 />
        <Div6 />
        <Div7 />
        <ButtonWFull />
      </div>
    </div>
  );
}

function DivBg() {
  return (
    <div className="bg-[#111] h-[755px] relative rounded-[20px] shrink-0 w-[770px]" data-name="Div [bg-[#111111]]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[30.484px] items-start pb-[8915.484px] pt-[41.5px] px-[42px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[28.7px] text-white whitespace-nowrap">
          <p className="leading-[40px]">Send Me a Message</p>
        </div>
        <FormSpaceY />
      </div>
    </div>
  );
}

function DivGrid() {
  return (
    <div className="h-[928.5px] relative shrink-0 w-[1540px]" data-name="Div [grid]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[60px] items-start relative size-full">
        <DivSpaceY2 />
        <DivBg />
      </div>
    </div>
  );
}

function DivMaxW7Xl() {
  return (
    <div className="absolute h-[1053.5px] left-[212.5px] top-[5785px] w-[1600px]" data-name="Div [max-w-7xl]">
      <div className="content-stretch flex flex-col gap-[80px] items-start pb-[8394.984px] relative size-full">
        <DivTextCenter />
        <DivGrid />
      </div>
    </div>
  );
}

function ImageWFull() {
  return (
    <div className="h-[320px] mr-[-504.656px] relative shrink-0 w-[504.66px]" data-name="Image [w-full]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull} />
    </div>
  );
}

function DivRelative() {
  return (
    <div className="h-[320px] relative shrink-0 w-[504.66px]" data-name="Div [relative]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pr-[1246.828px] relative size-full">
          <ImageWFull />
        </div>
      </div>
    </div>
  );
}

function SpanPx() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[78.63px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Figma</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx1() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[76.69px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">UI/UX</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx2() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[118.54px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Prototyping</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex() {
  return (
    <div className="absolute h-[35px] left-[30px] top-[155px] w-[273.86px]" data-name="Div [flex]">
      <div className="content-stretch flex gap-[10px] items-start pr-[1188.297px] relative size-full">
        <SpanPx />
        <SpanPx1 />
        <SpanPx2 />
      </div>
    </div>
  );
}

function ParagraphTextGray1() {
  return (
    <div className="absolute h-[60px] left-[30px] top-[75px] w-[444.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[5958.484px] pr-[28.89px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`Modern fitness tracking app with workout plans `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">and nutrition guides.</p>
        </div>
      </div>
    </div>
  );
}

function ButtonMt() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[30.67px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[14px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Demo</p>
      </div>
    </div>
  );
}

function ButtonMt1() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[139.67px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[8px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Source</p>
      </div>
    </div>
  );
}

function DivP() {
  return (
    <div className="h-[302px] relative shrink-0 w-[504.66px]" data-name="Div [p-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivFlex />
        <ParagraphTextGray1 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[30px] not-italic text-[23.6px] text-white top-[47px] whitespace-nowrap">
          <p className="leading-[35px]">Fitness App Design</p>
        </div>
        <ButtonMt />
        <ButtonMt1 />
      </div>
    </div>
  );
}

function DivGroup() {
  return (
    <div className="absolute bg-[#111] h-[622px] left-[1093.33px] rounded-[20px] top-[664px] w-[506.66px]" data-name="Div [group]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[5351.484px] pt-[2px] px-[2px] relative size-full">
          <DivRelative />
          <DivP />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function ImageWFull1() {
  return (
    <div className="h-[320px] mr-[-504.672px] relative shrink-0 w-[504.68px]" data-name="Image [w-full]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull1} />
    </div>
  );
}

function DivRelative1() {
  return (
    <div className="h-[320px] relative shrink-0 w-[504.68px]" data-name="Div [relative]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip pr-[700.156px] relative rounded-[inherit] size-full">
        <ImageWFull1 />
      </div>
    </div>
  );
}

function SpanPx3() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[78px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Vue.js</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx4() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[93.22px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Express</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx5() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[90.3px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Chart.js</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex1() {
  return (
    <div className="absolute h-[35px] left-[30px] top-[155px] w-[261.52px]" data-name="Div [flex]">
      <div className="content-stretch flex gap-[10px] items-start pr-[669.859px] relative size-full">
        <SpanPx3 />
        <SpanPx4 />
        <SpanPx5 />
      </div>
    </div>
  );
}

function ParagraphTextGray2() {
  return (
    <div className="absolute h-[60px] left-[30px] top-[75px] w-[444.68px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[5958.484px] pr-[11.094px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`Analytics dashboard for managing multiple social `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">media accounts.</p>
        </div>
      </div>
    </div>
  );
}

function ButtonMt2() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[31.34px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[14px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Demo</p>
      </div>
    </div>
  );
}

function ButtonMt3() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[140.34px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[8px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Source</p>
      </div>
    </div>
  );
}

function DivP1() {
  return (
    <div className="h-[302px] relative shrink-0 w-[504.68px]" data-name="Div [p-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivFlex1 />
        <ParagraphTextGray2 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[30px] not-italic text-[23.6px] text-white top-[47px] whitespace-nowrap">
          <p className="leading-[35px]">Social Media Dashboard</p>
        </div>
        <ButtonMt2 />
        <ButtonMt3 />
      </div>
    </div>
  );
}

function DivGroup1() {
  return (
    <div className="absolute bg-[#111] h-[622px] left-[546.66px] rounded-[20px] top-[664px] w-[506.68px]" data-name="Div [group]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[5351.484px] pt-[2px] px-[2px] relative size-full">
          <DivRelative1 />
          <DivP1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function ImageWFull2() {
  return (
    <div className="h-[320px] mr-[-504.656px] relative shrink-0 w-[504.66px]" data-name="Image [w-full]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull2} />
    </div>
  );
}

function DivRelative2() {
  return (
    <div className="h-[320px] relative shrink-0 w-[504.66px]" data-name="Div [relative]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip pr-[504.656px] relative rounded-[inherit] size-full">
        <ImageWFull2 />
      </div>
    </div>
  );
}

function SpanPx6() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[116.24px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">WordPress</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx7() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[65.99px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">PHP</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx8() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[88.36px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">MySQL</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex2() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[35px] items-start left-[30px] pr-[125.141px] top-[155px] w-[270.59px]" data-name="Div [flex]">
      <SpanPx6 />
      <SpanPx7 />
      <SpanPx8 />
    </div>
  );
}

function ParagraphTextGray3() {
  return (
    <div className="absolute h-[60px] left-[30px] top-[75px] w-[444.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[5958.484px] pr-[80.047px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`Professional corporate website with CMS `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">integration.</p>
        </div>
      </div>
    </div>
  );
}

function ButtonMt4() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[31px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[14px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Demo</p>
      </div>
    </div>
  );
}

function ButtonMt5() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[140px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[8px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Source</p>
      </div>
    </div>
  );
}

function DivP2() {
  return (
    <div className="h-[302px] relative shrink-0 w-[504.66px]" data-name="Div [p-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivFlex2 />
        <ParagraphTextGray3 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[30px] not-italic text-[23.6px] text-white top-[47px] whitespace-nowrap">
          <p className="leading-[35px]">Corporate Website</p>
        </div>
        <ButtonMt4 />
        <ButtonMt5 />
      </div>
    </div>
  );
}

function DivGroup2() {
  return (
    <div className="absolute bg-[#111] h-[622px] left-0 rounded-[20px] top-[664px] w-[506.66px]" data-name="Div [group]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[5351.484px] pt-[2px] px-[2px] relative size-full">
          <DivRelative2 />
          <DivP2 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function ImageWFull3() {
  return (
    <div className="h-[320px] mr-[-504.656px] relative shrink-0 w-[504.66px]" data-name="Image [w-full]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull3} />
    </div>
  );
}

function DivRelative3() {
  return (
    <div className="h-[320px] relative shrink-0 w-[504.66px]" data-name="Div [relative]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pr-[1246.828px] relative size-full">
          <ImageWFull3 />
        </div>
      </div>
    </div>
  );
}

function SpanPx9() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[130.19px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">React Native</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx10() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[98.1px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Firebase</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx11() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[76.69px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">UI/UX</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex3() {
  return (
    <div className="absolute h-[35px] left-[30px] top-[155px] w-[304.98px]" data-name="Div [flex]">
      <div className="content-stretch flex gap-[10px] items-start pr-[1230.141px] relative size-full">
        <SpanPx9 />
        <SpanPx10 />
        <SpanPx11 />
      </div>
    </div>
  );
}

function ParagraphTextGray4() {
  return (
    <div className="absolute h-[60px] left-[30px] top-[75px] w-[444.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[5294.484px] pr-[22.219px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`Intuitive mobile banking interface with seamless `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">user experience.</p>
        </div>
      </div>
    </div>
  );
}

function ButtonMt6() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[30.67px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[14px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Demo</p>
      </div>
    </div>
  );
}

function ButtonMt7() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[139.67px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[8px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Source</p>
      </div>
    </div>
  );
}

function DivP3() {
  return (
    <div className="h-[302px] relative shrink-0 w-[504.66px]" data-name="Div [p-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivFlex3 />
        <ParagraphTextGray4 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[30px] not-italic text-[23.6px] text-white top-[47px] whitespace-nowrap">
          <p className="leading-[35px]">Mobile Banking App UI</p>
        </div>
        <ButtonMt6 />
        <ButtonMt7 />
      </div>
    </div>
  );
}

function DivGroup3() {
  return (
    <div className="absolute bg-[#111] h-[622px] left-[1093.33px] rounded-[20px] top-0 w-[506.66px]" data-name="Div [group]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[4687.484px] pt-[2px] px-[2px] relative size-full">
          <DivRelative3 />
          <DivP3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function ImageWFull4() {
  return (
    <div className="h-[320px] mr-[-504.672px] relative shrink-0 w-[504.68px]" data-name="Image [w-full]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull4} />
    </div>
  );
}

function DivRelative4() {
  return (
    <div className="h-[320px] relative shrink-0 w-[504.68px]" data-name="Div [relative]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip pr-[700.156px] relative rounded-[inherit] size-full">
        <ImageWFull4 />
      </div>
    </div>
  );
}

function SpanPx12() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[83.49px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Next.js</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx13() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[92.25px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Tailwind</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx14() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[143.79px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Framer Motion</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex4() {
  return (
    <div className="absolute h-[35px] left-[30px] top-[155px] w-[319.53px]" data-name="Div [flex]">
      <div className="content-stretch flex gap-[10px] items-start pr-[616.375px] relative size-full">
        <SpanPx12 />
        <SpanPx13 />
        <SpanPx14 />
      </div>
    </div>
  );
}

function ParagraphTextGray5() {
  return (
    <div className="absolute h-[60px] left-[30px] top-[75px] w-[444.68px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[5294.484px] pr-[5.578px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`Creative portfolio website with smooth animations `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">and modern UI.</p>
        </div>
      </div>
    </div>
  );
}

function ButtonMt8() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[31.34px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[14px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Demo</p>
      </div>
    </div>
  );
}

function ButtonMt9() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[140.34px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[8px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Source</p>
      </div>
    </div>
  );
}

function DivP4() {
  return (
    <div className="h-[302px] relative shrink-0 w-[504.68px]" data-name="Div [p-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivFlex4 />
        <ParagraphTextGray5 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[30px] not-italic text-[23.6px] text-white top-[47px] whitespace-nowrap">
          <p className="leading-[35px]">Portfolio Website Design</p>
        </div>
        <ButtonMt8 />
        <ButtonMt9 />
      </div>
    </div>
  );
}

function DivGroup4() {
  return (
    <div className="absolute bg-[#111] h-[622px] left-[546.66px] rounded-[20px] top-0 w-[506.68px]" data-name="Div [group]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[4687.484px] pt-[2px] px-[2px] relative size-full">
          <DivRelative4 />
          <DivP4 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function ImageWFull5() {
  return (
    <div className="h-[320px] mr-[-504.656px] relative shrink-0 w-[504.66px]" data-name="Image [w-full]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull5} />
    </div>
  );
}

function DivRelative5() {
  return (
    <div className="h-[320px] relative shrink-0 w-[504.66px]" data-name="Div [relative]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip pr-[504.656px] relative rounded-[inherit] size-full">
        <ImageWFull5 />
      </div>
    </div>
  );
}

function ButtonMt10() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[31px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[14px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Demo</p>
      </div>
    </div>
  );
}

function SpanPx15() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[75.72px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">React</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx16() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[89.35px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Node.js</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx17() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[107.83px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">MongoDB</p>
        </div>
      </div>
    </div>
  );
}

function SpanPx18() {
  return (
    <div className="bg-[#1f1f1f] h-[35px] relative rounded-[33554428px] shrink-0 w-[75.72px]" data-name="Span [px-3]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[15px] not-italic text-[#0f8] text-[17.5px] top-[17px] whitespace-nowrap">
          <p className="leading-[25px]">Stripe</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex5() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[35px] items-start left-[30px] pr-[137.781px] top-[155px] w-[348.62px]" data-name="Div [flex]">
      <SpanPx15 />
      <SpanPx16 />
      <SpanPx17 />
      <SpanPx18 />
    </div>
  );
}

function ParagraphTextGray6() {
  return (
    <div className="absolute h-[60px] left-[30px] top-[75px] w-[444.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[5294.484px] pr-[6.672px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`A full-featured e-commerce solution with payment `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">integration and admin dashboard.</p>
        </div>
      </div>
    </div>
  );
}

function ButtonMt11() {
  return (
    <div className="absolute border border-[#0f8] border-solid h-[53px] left-[140px] rounded-[12.5px] top-[219.52px] w-[86px]" data-name="Button [mt-6]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[8px] not-italic text-[#0f8] text-[20px] top-[26px] whitespace-nowrap">
        <p className="leading-[30px]">Source</p>
      </div>
    </div>
  );
}

function DivP5() {
  return (
    <div className="h-[302px] relative shrink-0 w-[504.66px]" data-name="Div [p-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <ButtonMt10 />
        <DivFlex5 />
        <ParagraphTextGray6 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[30px] not-italic text-[23.6px] text-white top-[47px] whitespace-nowrap">
          <p className="leading-[35px]">Modern E-commerce Platform</p>
        </div>
        <ButtonMt11 />
      </div>
    </div>
  );
}

function DivGroup5() {
  return (
    <div className="absolute bg-[#111] h-[622px] left-0 rounded-[20px] top-0 w-[506.66px]" data-name="Div [group]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[4687.484px] pt-[2px] px-[2px] relative size-full">
          <DivRelative5 />
          <DivP5 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function DivGrid1() {
  return (
    <div className="absolute h-[1288px] left-0 top-[317px] w-[1600px]" data-name="Div [grid]">
      <DivGroup />
      <DivGroup1 />
      <DivGroup2 />
      <DivGroup3 />
      <DivGroup4 />
      <DivGroup5 />
    </div>
  );
}

function ButtonPx() {
  return (
    <div className="bg-[#0f8] h-[52px] relative rounded-[12.5px] shadow-[0px_0px_20px_0px_rgba(0,255,136,0.3),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0),0px_0px_0px_0px_rgba(0,0,0,0)] shrink-0 w-[82.24px]" data-name="Button [px-6]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[30px] not-italic text-[20px] text-black top-[26px] whitespace-nowrap">
          <p className="leading-[30px]">All</p>
        </div>
      </div>
    </div>
  );
}

function ButtonPx1() {
  return (
    <div className="bg-[#111] h-[52px] relative rounded-[12.5px] shrink-0 w-[102.77px]" data-name="Button [px-6]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[31px] not-italic text-[#d1d5dc] text-[20px] top-[26px] whitespace-nowrap">
          <p className="leading-[30px]">Web</p>
        </div>
      </div>
    </div>
  );
}

function ButtonPx2() {
  return (
    <div className="bg-[#111] h-[52px] relative rounded-[12.5px] shrink-0 w-[120.93px]" data-name="Button [px-6]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[31px] not-italic text-[#d1d5dc] text-[20px] top-[26px] whitespace-nowrap">
          <p className="leading-[30px]">Mobile</p>
        </div>
      </div>
    </div>
  );
}

function ButtonPx3() {
  return (
    <div className="bg-[#111] h-[52px] relative rounded-[12.5px] shrink-0 w-[124.27px]" data-name="Button [px-6]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[12.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[31px] not-italic text-[#d1d5dc] text-[20px] top-[26px] whitespace-nowrap">
          <p className="leading-[30px]">Design</p>
        </div>
      </div>
    </div>
  );
}

function DivFlex6() {
  return (
    <div className="absolute h-[52px] left-0 top-[205px] w-[430.21px]" data-name="Div [flex]">
      <div className="content-stretch flex gap-[20px] items-start pl-[554.906px] pr-[90.234px] relative size-full">
        <ButtonPx />
        <ButtonPx1 />
        <ButtonPx2 />
        <ButtonPx3 />
      </div>
    </div>
  );
}

function DivW8() {
  return <div className="absolute h-[5px] left-[750px] top-[120px] w-[100px]" data-name="Div [w-20]" />;
}

function DivTextCenter1() {
  return (
    <div className="absolute h-[125px] left-0 top-0 w-[1600px]" data-name="Div [text-center]">
      <DivW8 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[539.91px] not-italic text-[59.4px] text-white top-[69.5px] whitespace-nowrap">
        <p>
          <span className="leading-[60px]">{`My Recent `}</span>
          <span className="bg-clip-text leading-[60px] text-[rgba(0,0,0,0)]" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(173.706deg, rgb(0, 255, 136) 0%, rgb(0, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
            Projects
          </span>
        </p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[737.89px] not-italic text-[#0f8] text-[20px] top-[15px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[30px]">Portfolio</p>
      </div>
    </div>
  );
}

function DivMaxW7Xl1() {
  return (
    <div className="absolute h-[1605px] left-[152.5px] top-[100px] w-[1600px]" data-name="Div [max-w-7xl]">
      <DivGrid1 />
      <DivFlex6 />
      <DivTextCenter1 />
    </div>
  );
}

function SectionProjects() {
  return (
    <div className="absolute bg-[#050505] h-[1805px] left-[-0.5px] top-[3688px] w-[1905px]" data-name="Section [projects]">
      <DivMaxW7Xl1 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[40px] size-[20px] top-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M10 12.5V2.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3053b100} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p37dcb700} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function ButtonBg00Ff() {
  return (
    <div className="absolute bg-[#0f8] h-[60px] left-0 rounded-[12.5px] top-[683.48px] w-[232.3px]" data-name="Button [bg-[#00ff88]]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[70px] not-italic text-[20px] text-black top-[30px] whitespace-nowrap">
        <p className="leading-[30px]">Download CV</p>
      </div>
      <Icon4 />
    </div>
  );
}

function DivBg1() {
  return (
    <div className="bg-[#111] h-[145.99px] relative rounded-[20.5px] shrink-0 w-[243.33px]" data-name="Div [bg-[#111111]]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative size-full whitespace-nowrap">
        <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[53.39px] text-[#99a1af] text-[17.5px] top-[111.98px]">
          <p className="leading-[25px]">Years Experience</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[104.55px] text-[30px] text-white top-[74.5px]">
          <p className="leading-[40px]">2+</p>
        </div>
      </div>
    </div>
  );
}

function DivBg2() {
  return (
    <div className="bg-[#111] h-[145.99px] relative rounded-[20.5px] shrink-0 w-[243.33px]" data-name="Div [bg-[#111111]]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative size-full whitespace-nowrap">
        <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[45.3px] text-[#99a1af] text-[17.5px] top-[111.98px]">
          <p className="leading-[25px]">Projects Completed</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[87.88px] text-[30px] text-white top-[74.5px]">
          <p className="leading-[40px]">100+</p>
        </div>
      </div>
    </div>
  );
}

function DivBg3() {
  return (
    <div className="bg-[#111] h-[145.99px] relative rounded-[20.5px] shrink-0 w-[243.33px]" data-name="Div [bg-[#111111]]">
      <div aria-hidden="true" className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[20.5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative size-full whitespace-nowrap">
        <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[67.19px] text-[#99a1af] text-[17.5px] top-[111.98px]">
          <p className="leading-[25px]">Happy Clients</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col justify-center left-[96.22px] text-[30px] text-white top-[74.5px]">
          <p className="leading-[40px]">50+</p>
        </div>
      </div>
    </div>
  );
}

function DivGrid3() {
  return (
    <div className="absolute h-[175.99px] left-0 top-[457.5px] w-[729.99px]" data-name="Div [grid]">
      <div className="content-stretch flex gap-[20px] items-start pr-[781.172px] pt-[30px] relative size-full">
        <DivBg1 />
        <DivBg2 />
        <DivBg3 />
      </div>
    </div>
  );
}

function ParagraphTextGray7() {
  return (
    <div className="absolute h-[99px] left-0 top-[330px] w-[770px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[1574.5px] pr-[52.422px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`When I'm not coding, you can find me exploring new technologies, contributing to `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`open-source projects, or mentoring aspiring developers. I believe in continuous `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">learning and staying updated with the latest industry trends.</p>
        </div>
      </div>
    </div>
  );
}

function ParagraphTextGray8() {
  return (
    <div className="absolute h-[99px] left-0 top-[202.5px] w-[770px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[1447px] pr-[15.016px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`I'm passionate about clean code, elegant design, and crafting digital experiences that `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`make a difference. Whether it's a complex web application or a simple landing page, I `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">bring creativity and technical excellence to every project.</p>
        </div>
      </div>
    </div>
  );
}

function ParagraphTextGray9() {
  return (
    <div className="absolute h-[99px] left-0 top-[75px] w-[770px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[1319.5px] pr-[2.969px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`With over 5 years of experience in web development, I specialize in creating modern, `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">responsive, and user-friendly websites. My expertise spans across front-end and back-</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">end technologies, enabling me to deliver complete web solutions.</p>
        </div>
      </div>
    </div>
  );
}

function DivSpaceY1() {
  return (
    <div className="absolute h-[743.49px] left-[415px] top-0 w-[770px]" data-name="Div [space-y-6]">
      <ButtonBg00Ff />
      <DivGrid3 />
      <ParagraphTextGray7 />
      <ParagraphTextGray8 />
      <ParagraphTextGray9 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-0 not-italic text-[34.7px] text-white top-[22px] whitespace-nowrap">
        <p>
          <span className="leading-[45px]">{`I'm a Passionate `}</span>
          <span className="leading-[45px] text-[#0f8]">Web Developer</span>
        </p>
      </div>
    </div>
  );
}

function DivGrid2() {
  return (
    <div className="h-[743.49px] relative shrink-0 w-[1600px]" data-name="Div [grid]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivSpaceY1 />
      </div>
    </div>
  );
}

function DivMaxW7Xl2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[868.49px] items-start left-[122.5px] pb-[328.516px] top-[1198px] w-[1600px]" data-name="Div [max-w-7xl]">
      <DivGrid2 />
    </div>
  );
}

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

function Icon5() {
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
      <Icon5 />
    </div>
  );
}

function Icon6() {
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
      <Icon6 />
    </div>
  );
}

function ImageWFull6() {
  return (
    <div className="absolute h-[424px] left-0 top-0 w-[636px]" data-name="Image [w-full]">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWFull1} />
    </div>
  );
}

function DivRelative7() {
  return (
    <div className="absolute border-2 border-[#1f1f1f] border-solid h-[428px] left-0 overflow-clip rounded-[30px] top-0 w-[640px]" data-name="Div [relative]">
      <ImageWFull6 />
    </div>
  );
}

function DivRelative6() {
  return (
    <div className="absolute left-[895px] size-[640px] top-[102.48px]" data-name="Div [relative]">
      <DivAbsolute3 />
      <DivAbsolute4 />
      <DivAbsolute5 />
      <DivRelative7 />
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

function ParagraphTextGray10() {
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

function Div8() {
  return (
    <div className="h-[295px] relative shrink-0 w-[770px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <ParagraphTextGray10 />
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

function Icon7() {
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
        <Icon7 />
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

function DivFlex7() {
  return (
    <div className="h-[64px] relative shrink-0 w-[414.82px]" data-name="Div [flex]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-start pr-[1.703px] relative size-full">
        <LinkBg00Ff />
        <LinkBgTransparent />
      </div>
    </div>
  );
}

function Icon8() {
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
        <Icon8 />
      </div>
    </div>
  );
}

function Icon9() {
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
        <Icon9 />
      </div>
    </div>
  );
}

function Icon10() {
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
        <Icon10 />
      </div>
    </div>
  );
}

function DivFlex8() {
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

function DivFlex10() {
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

function DivFlex11() {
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

function DivFlex12() {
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

function DivFlex13() {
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

function DivFlex14() {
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

function DivFlex15() {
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

function DivFlex9() {
  return (
    <div className="h-[143.97px] relative shrink-0 w-[770px]" data-name="Div [flex]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative size-full whitespace-nowrap">
        <DivFlex10 />
        <DivFlex11 />
        <DivFlex12 />
        <DivFlex13 />
        <DivFlex14 />
        <DivFlex15 />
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
        <DivFlex9 />
      </div>
    </div>
  );
}

function DivSpaceY3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[30px] h-[664.97px] items-start left-0 top-0" data-name="Div [space-y-6]">
      <DivInlineFlex />
      <Div8 />
      <DivFlex7 />
      <DivFlex8 />
      <DivPt />
    </div>
  );
}

function DivGrid4() {
  return (
    <div className="absolute h-[844.97px] left-[152.5px] top-[103.52px] w-[1600px]" data-name="Div [grid]">
      <DivRelative6 />
      <DivSpaceY3 />
    </div>
  );
}

function SectionHome() {
  return (
    <div className="absolute h-[972px] left-0 overflow-clip top-0 w-[1905px]" data-name="Section [home]">
      <DivAbsolute />
      <DivGrid4 />
    </div>
  );
}

function DivW9() {
  return <div className="absolute h-[5px] left-[750px] top-[120px] w-[100px]" data-name="Div [w-20]" />;
}

function DivTextCenter2() {
  return (
    <div className="absolute h-[125px] left-[122.5px] top-[1022px] w-[1600px]" data-name="Div [text-center]">
      <DivW9 />
      <div className="-translate-y-1/2 absolute bg-clip-text flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[663px] not-italic text-[59.4px] text-[rgba(0,0,0,0)] top-[62px] whitespace-nowrap" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(167.605deg, rgb(0, 255, 136) 0%, rgb(0, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
        <p className="leading-[60px]">About Me</p>
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="h-[6839px] mb-[-0.016px] relative shrink-0 w-[1905px]" data-name="Main">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivMaxW7Xl />
        <SectionProjects />
        <DivMaxW7Xl2 />
        <SectionHome />
        <DivTextCenter2 />
      </div>
    </div>
  );
}

function DivFlex16() {
  return (
    <div className="h-[50px] relative shrink-0 w-[493.33px]" data-name="Div [flex]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-0 not-italic text-[25px] text-white top-[24.52px] whitespace-nowrap">
          <p className="leading-[35px]">Ashwin V</p>
        </div>
      </div>
    </div>
  );
}

function ParagraphTextGray11() {
  return (
    <div className="h-[90px] relative shrink-0 w-[493.33px]" data-name="Paragraph [text-gray-400]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[10657.984px] pr-[45.265px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`Creating beautiful, functional web experiences that `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">{`make a difference. Let's build something amazing `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">together.</p>
        </div>
      </div>
    </div>
  );
}

function Div9() {
  return (
    <div className="h-[190px] relative shrink-0 w-[493.33px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start pb-[10567.984px] relative size-full">
        <DivFlex16 />
        <ParagraphTextGray11 />
      </div>
    </div>
  );
}

function ListSpaceY() {
  return (
    <div className="h-[180px] relative shrink-0 w-[493.33px]" data-name="List [space-y-2]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[10px] items-start leading-[0] not-italic pb-[10642.984px] pr-[416.625px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">Home</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">About</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">Skills</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">Projects</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[30px]">Contact</p>
        </div>
      </div>
    </div>
  );
}

function Div10() {
  return (
    <div className="h-[215px] relative shrink-0 w-[493.33px]" data-name="Div">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start pb-[10387.984px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[20.9px] text-white whitespace-nowrap">
          <p className="leading-[35px]">Quick Links</p>
        </div>
        <ListSpaceY />
      </div>
    </div>
  );
}

function DivGrid5() {
  return (
    <div className="h-[285px] relative shrink-0 w-[1480.01px]" data-name="Div [grid]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[60px] items-start relative size-full">
        <Div9 />
        <Div10 />
      </div>
    </div>
  );
}

function DivFlex17() {
  return (
    <div className="absolute h-[25px] left-0 top-[31px] w-[1600px]" data-name="Div [flex]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-0 not-italic text-[#99a1af] text-[17.5px] top-[12px] whitespace-nowrap">
        <p className="leading-[25px]">© 2026 Ashwin V. All rights reserved.</p>
      </div>
    </div>
  );
}

function DivBorderT() {
  return (
    <div className="h-[56px] relative shrink-0 w-[1600px]" data-name="Div [border-t]">
      <div aria-hidden="true" className="absolute border-[#1f1f1f] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivFlex17 />
      </div>
    </div>
  );
}

function DivMaxW7Xl3() {
  return (
    <div className="absolute h-[341px] left-[152.5px] top-[61px] w-[1600px]" data-name="Div [max-w-7xl]">
      <div className="content-stretch flex flex-col gap-[40px] items-start pb-[10592.984px] relative size-full">
        <DivGrid5 />
        <DivBorderT />
      </div>
    </div>
  );
}

function FooterBg() {
  return (
    <div className="bg-[#050505] h-[472px] mb-[-0.016px] relative shrink-0 w-[1905px]" data-name="Footer [bg-[#050505]]">
      <div aria-hidden="true" className="absolute border-[#1f1f1f] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivMaxW7Xl3 />
      </div>
    </div>
  );
}

function DivMinHScreen() {
  return (
    <div className="absolute bg-[#0a0a0a] content-stretch flex flex-col h-[7311px] items-start left-0 pb-[0.016px] top-0 w-[1905px]" data-name="Div [min-h-screen]">
      <Main />
      <FooterBg />
    </div>
  );
}

function Div() {
  return (
    <div className="absolute h-[7311px] left-[0.5px] top-0 w-[1905px]" data-name="Div">
      <DivMinHScreen />
    </div>
  );
}

function DivW10() {
  return <div className="absolute h-[5px] left-[622.5px] top-[120px] w-[100px]" data-name="Div [w-20]" />;
}

function DivTextCenter3() {
  return (
    <div className="h-[125px] relative shrink-0 w-[1345px]" data-name="Div [text-center]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivW10 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[548.5px] not-italic text-[59.4px] text-white top-[75px] whitespace-nowrap">
          <p>
            <span className="leading-[60px]">{`My `}</span>
            <span className="bg-clip-text leading-[60px] text-[rgba(0,0,0,0)]" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(166.346deg, rgb(0, 255, 136) 0%, rgb(0, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
              Skills
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function ParagraphTextGray12() {
  return (
    <div className="absolute h-[99px] left-[40px] top-[205px] w-[339.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[4403.453px] pr-[36.14px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`Ongoing support, updates, and `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`maintenance to keep your website `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">running smoothly and securely.</p>
        </div>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-[24px] size-[32px] top-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p263d100} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p21315c00} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function DivW3() {
  return (
    <div className="absolute left-[40px] rounded-[20.5px] size-[80px] top-[40px]" data-name="Div [w-16]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon11 />
    </div>
  );
}

function DivGroup6() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[404.5px] left-[923.33px] rounded-[20px] top-[477px] w-[421.66px]" data-name="Div [group]">
      <ParagraphTextGray12 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[40px] not-italic text-[23.6px] text-white top-[167px] whitespace-nowrap">
        <p className="leading-[35px]">Web Maintenance</p>
      </div>
      <DivW3 />
    </div>
  );
}

function ParagraphTextGray13() {
  return (
    <div className="absolute h-[99px] left-[40px] top-[205px] w-[339.68px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[4403.453px] pr-[22.391px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`Improve your website's visibility and `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`ranking on search engines with `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">proven SEO strategies.</p>
        </div>
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-[24px] size-[32px] top-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d="M28 28L22.2133 22.2133" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p27fd0e80} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function DivW4() {
  return (
    <div className="absolute left-[40px] rounded-[20.5px] size-[80px] top-[40px]" data-name="Div [w-16]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon12 />
    </div>
  );
}

function DivGroup7() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[404.5px] left-[461.66px] rounded-[20px] top-[477px] w-[421.68px]" data-name="Div [group]">
      <ParagraphTextGray13 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[40px] not-italic text-[23.6px] text-white top-[167px] whitespace-nowrap">
        <p className="leading-[35px]">SEO Optimization</p>
      </div>
      <DivW4 />
    </div>
  );
}

function ParagraphTextGray14() {
  return (
    <div className="absolute h-[99px] left-[40px] top-[205px] w-[339.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[4403.453px] pr-[3.968px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`Responsive mobile interfaces that `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`work flawlessly across all devices and `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">screen sizes.</p>
        </div>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="absolute left-[24px] size-[32px] top-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p26ab5000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M16 24H16.0133" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function DivW5() {
  return (
    <div className="absolute left-[40px] rounded-[20.5px] size-[80px] top-[40px]" data-name="Div [w-16]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon13 />
    </div>
  );
}

function DivGroup8() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[404.5px] left-0 rounded-[20px] top-[477px] w-[421.66px]" data-name="Div [group]">
      <ParagraphTextGray14 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[40px] not-italic text-[23.6px] text-white top-[167px] whitespace-nowrap">
        <p className="leading-[35px]">Mobile App UI</p>
      </div>
      <DivW5 />
    </div>
  );
}

function ParagraphTextGray15() {
  return (
    <div className="absolute h-[99px] left-[40px] top-[205px] w-[339.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[3926.453px] pr-[1.703px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`Full-featured online stores with secure `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`payment integration, inventory `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">management, and order tracking.</p>
        </div>
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-[24px] size-[32px] top-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p362f5e00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p26b4fb80} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.pb3be080} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function DivW6() {
  return (
    <div className="absolute left-[40px] rounded-[20.5px] size-[80px] top-[40px]" data-name="Div [w-16]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon14 />
    </div>
  );
}

function DivGroup9() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[437px] left-[923.33px] rounded-[20px] top-0 w-[421.66px]" data-name="Div [group]">
      <ParagraphTextGray15 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[40px] not-italic text-[23.6px] text-white top-[167px] whitespace-nowrap">
        <p className="leading-[35px]">E-commerce Websites</p>
      </div>
      <DivW6 />
    </div>
  );
}

function ParagraphTextGray16() {
  return (
    <div className="absolute h-[99px] left-[40px] top-[205px] w-[339.68px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[3926.453px] pr-[2.875px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`Beautiful, intuitive interfaces designed `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`with users in mind. Creating seamless `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">experiences that drive engagement.</p>
        </div>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-[24px] size-[32px] top-[24px]" data-name="Icon">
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

function DivW11() {
  return (
    <div className="absolute left-[40px] rounded-[20.5px] size-[80px] top-[40px]" data-name="Div [w-16]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon15 />
    </div>
  );
}

function DivGroup10() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[437px] left-[461.66px] rounded-[20px] top-0 w-[421.68px]" data-name="Div [group]">
      <ParagraphTextGray16 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[40px] not-italic text-[23.6px] text-white top-[167px] whitespace-nowrap">
        <p className="leading-[35px]">UI/UX Design</p>
      </div>
      <DivW11 />
    </div>
  );
}

function ParagraphTextGray17() {
  return (
    <div className="absolute h-[132px] left-[40px] top-[205px] w-[339.66px]" data-name="Paragraph [text-gray-400]">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal items-start leading-[0] not-italic pb-[3926.453px] pr-[7.234px] relative size-full text-[#99a1af] text-[20px] whitespace-nowrap">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`Custom, responsive websites built `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`with modern technologies. From `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">{`simple landing pages to complex web `}</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[32.5px]">applications.</p>
        </div>
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="absolute left-[24px] size-[32px] top-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p1dee4500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p3e93a2e0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M2.66667 16H29.3333" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function DivW12() {
  return (
    <div className="absolute left-[40px] rounded-[20.5px] size-[80px] top-[40px]" data-name="Div [w-16]" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
      <Icon16 />
    </div>
  );
}

function DivGroup11() {
  return (
    <div className="absolute bg-[#111] border border-[#1f1f1f] border-solid h-[437px] left-0 rounded-[20px] top-0 w-[421.66px]" data-name="Div [group]">
      <ParagraphTextGray17 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[40px] not-italic text-[23.6px] text-white top-[167px] whitespace-nowrap">
        <p className="leading-[35px]">Website Development</p>
      </div>
      <DivW12 />
    </div>
  );
}

function DivGrid6() {
  return (
    <div className="h-[881.5px] relative shrink-0 w-[1345px]" data-name="Div [grid]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <DivGroup6 />
        <DivGroup7 />
        <DivGroup8 />
        <DivGroup9 />
        <DivGroup10 />
        <DivGroup11 />
      </div>
    </div>
  );
}

function DivMaxW7Xl4() {
  return (
    <div className="absolute h-[1006.5px] left-[301px] top-[2300px] w-[1345px]" data-name="Div [max-w-7xl]">
      <div className="content-stretch flex flex-col gap-[80px] items-start pb-[2666.453px] relative size-full">
        <DivTextCenter3 />
        <DivGrid6 />
      </div>
    </div>
  );
}

export default function Body() {
  return (
    <div className="bg-[#0a0a0a] relative size-full" data-name="Body">
      <Div />
      <DivMaxW7Xl4 />
    </div>
  );
}