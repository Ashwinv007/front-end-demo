import svgPaths from "../../imports/svg-5j6z75ge5e";
import imgImageWFull from "figma:asset/6e885145e797676ff1f3ac8151d7a4b2e674a6c2.png";

export default function Hero() {
  return (
    <section id="hero" className="relative bg-[#050505] min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 lg:pt-0">
      {/* Background Gradient Effects */}
      <div className="absolute h-[972px] left-0 overflow-clip top-0 w-full max-w-[1905px]">
        <div className="absolute bg-[rgba(0,255,255,0.1)] blur-[40px] md:blur-[60px] right-[10px] md:right-[50px] lg:right-[200px] rounded-[33554428px] w-[180px] md:w-[360px] lg:w-[480px] h-[180px] md:h-[360px] lg:h-[480px] top-[368.93px]" />
        <div className="absolute bg-[rgba(0,255,136,0.1)] blur-[35px] md:blur-[50px] left-[10px] md:left-[50px] rounded-[33554428px] w-[140px] md:w-[280px] lg:w-[360px] h-[140px] md:h-[280px] lg:h-[360px] top-[63.66px]" />
      </div>

      {/* Main Grid Container */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-12 lg:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-12 lg:gap-20 items-start">
          {/* Left Side - Text Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-[30px]">
            {/* Available Badge */}
            <div className="inline-flex items-center bg-[#111] border border-[#1f1f1f] rounded-full h-[40px] sm:h-[44px] md:h-[52px] px-3 sm:px-4 md:px-5 gap-2 md:gap-3">
              <div className="relative w-[10px] sm:w-[12px] md:w-[15px] h-[10px] sm:h-[12px] md:h-[15px]">
                <div className="absolute bg-[#0f8] opacity-75 rounded-full w-[20px] sm:w-[24px] md:w-[29.802px] h-[20px] sm:h-[24px] md:h-[29.802px] -left-[5px] sm:-left-[6px] md:-left-[7.4px] -top-[5px] sm:-top-[6px] md:-top-[7.4px] animate-ping" />
                <div className="absolute bg-[#0f8] rounded-full w-[10px] sm:w-[12px] md:w-[15px] h-[10px] sm:h-[12px] md:h-[15px]" />
              </div>
              <span className="text-[#d1d5dc] text-[14px] sm:text-[16px] md:text-[20px] leading-[20px] sm:leading-[24px] md:leading-[30px] font-['Inter'] font-normal">Available for work</span>
            </div>

            {/* Main Heading */}
            <div className="md:h-auto">
              <h1 className="text-[32px] sm:text-[40px] md:text-[60px] lg:text-[95.8px] leading-[38px] sm:leading-[45px] md:leading-[65px] lg:leading-[90px] font-['Inter'] font-normal text-white mb-3 sm:mb-4 md:mb-6">
                Hi, I'm <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(172.914deg, rgb(0, 255, 136) 0%, rgb(0, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>Ashwin V</span>
              </h1>
              <p className="text-[20px] sm:text-[24px] md:text-[32px] lg:text-[43.4px] leading-[28px] sm:leading-[32px] md:leading-[42px] lg:leading-[50px] font-['Inter'] font-normal text-[#d1d5dc] mb-3 sm:mb-4 md:mb-8">Full stack Web Developer</p>
              <p className="text-[16px] sm:text-[17.5px] md:text-[20px] lg:text-[22.5px] leading-[26px] sm:leading-[28px] md:leading-[32px] lg:leading-[35px] font-['Inter'] font-normal text-[#99a1af] max-w-[720px]">
                I craft beautiful, functional web experiences that solve real problems. 
                Specialized in modern web technologies and creating seamless user 
                interfaces.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5 mt-6 sm:mt-8 md:mt-12 lg:mt-16">
              <button className="bg-[#0f8] text-black h-[50px] sm:h-[54px] md:h-[64px] px-6 sm:px-8 md:px-10 rounded-[12.5px] font-['Inter'] font-normal text-[16px] sm:text-[17.5px] md:text-[20px] leading-[24px] sm:leading-[25px] md:leading-[30px] hover:shadow-[0px_0px_30px_0px_rgba(0,255,136,0.5)] transition-all flex items-center justify-center gap-2 sm:gap-3">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.p32186a00} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p3158cb00} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.pbb8dfc0} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p30d40500} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
                Hire Me
              </button>
              <button className="border-2 border-[#0f8] text-[#0f8] h-[50px] sm:h-[54px] md:h-[64px] px-6 sm:px-8 md:px-12 rounded-[12.5px] font-['Inter'] font-normal text-[16px] sm:text-[17.5px] md:text-[20px] leading-[24px] sm:leading-[25px] md:leading-[30px] hover:bg-[#0f8] hover:text-black transition-all">
                View Projects
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 sm:gap-4 md:gap-5 pt-3 sm:pt-4 md:pt-5">
              <button className="bg-[#111] border border-[#1f1f1f] w-[45px] sm:w-[50px] md:w-[60px] h-[45px] sm:h-[50px] md:h-[60px] rounded-[12.5px] hover:border-[#0f8] transition-colors flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.pbf3e180} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p5272800} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </button>
              <button className="bg-[#111] border border-[#1f1f1f] w-[45px] sm:w-[50px] md:w-[60px] h-[45px] sm:h-[50px] md:h-[60px] rounded-[12.5px] hover:border-[#0f8] transition-colors flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.peba4c00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M5 7.5H1.66667V17.5H5V7.5Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p25677470} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </button>
              <button className="bg-[#111] border border-[#1f1f1f] w-[45px] sm:w-[50px] md:w-[60px] h-[45px] sm:h-[50px] md:h-[60px] rounded-[12.5px] hover:border-[#0f8] transition-colors flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.p24d83580} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.pd919a80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </button>
            </div>

            {/* Tech Stack */}
            <div className="pt-6 sm:pt-8 md:pt-10">
              <p className="text-[#99a1af] text-[16px] sm:text-[17.5px] md:text-[20px] leading-[24px] sm:leading-[25px] md:leading-[30px] font-['Inter'] font-normal mb-3 sm:mb-4 md:mb-5">Tech Stack</p>
              <div className="flex flex-wrap gap-2 md:gap-3">
                <div className="bg-[#111] border border-[#1f1f1f] rounded-[12.5px] h-[45px] sm:h-[50px] md:h-[61.99px] px-3 sm:px-4 md:px-5 flex items-center gap-2 md:gap-3">
                  <span className="text-[20px] sm:text-[24px] md:text-[30px] leading-[28px] sm:leading-[32px] md:leading-[40px]">🌐</span>
                  <span className="text-[#d1d5dc] text-[15px] sm:text-[17.5px] md:text-[20px] leading-[22px] sm:leading-[25px] md:leading-[30px] font-['Inter'] font-normal">HTML</span>
                </div>
                <div className="bg-[#111] border border-[#1f1f1f] rounded-[12.5px] h-[45px] sm:h-[50px] md:h-[61.99px] px-3 sm:px-4 md:px-5 flex items-center gap-2 md:gap-3">
                  <span className="text-[20px] sm:text-[24px] md:text-[30px] leading-[28px] sm:leading-[32px] md:leading-[40px]">🎨</span>
                  <span className="text-[#d1d5dc] text-[15px] sm:text-[17.5px] md:text-[20px] leading-[22px] sm:leading-[25px] md:leading-[30px] font-['Inter'] font-normal">CSS</span>
                </div>
                <div className="bg-[#111] border border-[#1f1f1f] rounded-[12.5px] h-[45px] sm:h-[50px] md:h-[61.99px] px-3 sm:px-4 md:px-5 flex items-center gap-2 md:gap-3">
                  <span className="text-[20px] sm:text-[24px] md:text-[30px] leading-[28px] sm:leading-[32px] md:leading-[40px]">⚡</span>
                  <span className="text-[#d1d5dc] text-[15px] sm:text-[17.5px] md:text-[20px] leading-[22px] sm:leading-[25px] md:leading-[30px] font-['Inter'] font-normal">JavaScript</span>
                </div>
                <div className="bg-[#111] border border-[#1f1f1f] rounded-[12.5px] h-[45px] sm:h-[50px] md:h-[61.99px] px-3 sm:px-4 md:px-5 flex items-center gap-2 md:gap-3">
                  <span className="text-[20px] sm:text-[24px] md:text-[30px] leading-[28px] sm:leading-[32px] md:leading-[40px]">⚛️</span>
                  <span className="text-[#d1d5dc] text-[15px] sm:text-[17.5px] md:text-[20px] leading-[22px] sm:leading-[25px] md:leading-[30px] font-['Inter'] font-normal">React</span>
                </div>
                <div className="bg-[#111] border border-[#1f1f1f] rounded-[12.5px] h-[45px] sm:h-[50px] md:h-[61.99px] px-3 sm:px-4 md:px-5 flex items-center gap-2 md:gap-3">
                  <span className="text-[20px] sm:text-[24px] md:text-[30px] leading-[28px] sm:leading-[32px] md:leading-[40px]">🟢</span>
                  <span className="text-[#d1d5dc] text-[15px] sm:text-[17.5px] md:text-[20px] leading-[22px] sm:leading-[25px] md:leading-[30px] font-['Inter'] font-normal">Node.js</span>
                </div>
                <div className="bg-[#111] border border-[#1f1f1f] rounded-[12.5px] h-[45px] sm:h-[50px] md:h-[61.99px] px-3 sm:px-4 md:px-5 flex items-center gap-2 md:gap-3">
                  <span className="text-[20px] sm:text-[24px] md:text-[30px] leading-[28px] sm:leading-[32px] md:leading-[40px]">▲</span>
                  <span className="text-[#d1d5dc] text-[15px] sm:text-[17.5px] md:text-[20px] leading-[22px] sm:leading-[25px] md:leading-[30px] font-['Inter'] font-normal">Next.js</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Image with Floating Icons */}
          <div className="relative lg:ml-auto hidden lg:block">
            <div className="relative w-full max-w-[640px]">
              {/* Background Blur Effect */}
              <div className="absolute blur-[32px] left-0 rounded-[30px] w-[640px] h-[640px] top-0" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }} />
              
              {/* Floating Code Icon */}
              <div className="absolute bg-[#0f8] right-[80px] -top-[56px] rounded-[20px] shadow-[0px_0px_30px_0px_rgba(0,255,136,0.5)] w-[100px] h-[100px] flex items-center justify-center z-20">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32">
                  <path d={svgPaths.p1f27b5c0} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  <path d={svgPaths.p840b880} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  <path d={svgPaths.p29564b00} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                </svg>
              </div>

              {/* Floating Palette Icon */}
              <div className="absolute bg-[#0ff] -left-[20px] top-[521px] rounded-[20px] shadow-[0px_0px_30px_0px_rgba(0,255,255,0.5)] w-[100px] h-[100px] flex items-center justify-center z-20">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32">
                  <path d={svgPaths.p28e73700} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  <path d={svgPaths.p29be2880} fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  <path d={svgPaths.pd3e9900} fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  <path d={svgPaths.p3b1e3600} fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  <path d={svgPaths.p1e3a1ef0} fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                </svg>
              </div>

              {/* Main Image Container */}
              <div className="relative border-2 border-[#1f1f1f] overflow-clip rounded-[30px] w-[640px] h-[428px]">
                <img 
                  alt="Ashwin V - Full stack Web Developer" 
                  className="absolute inset-0 max-w-none object-contain pointer-events-none w-full h-full" 
                  src={imgImageWFull} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}