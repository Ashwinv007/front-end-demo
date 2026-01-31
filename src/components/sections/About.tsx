export default function About() {
  return (
    <section id="about" className="relative bg-[#050505] py-10 sm:py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-20">
          <p className="text-[#0f8] text-[16px] sm:text-[17.5px] md:text-xl tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">About</p>
          <div className="w-[70px] sm:w-[80px] md:w-[100px] h-[3px] sm:h-[4px] md:h-[5px] bg-gradient-to-r from-[#0f8] to-[#0ff] mx-auto mb-5 sm:mb-6 md:mb-8" />
          <h2 className="text-[32px] sm:text-[40px] md:text-[50px] lg:text-6xl font-normal text-white leading-[38px] sm:leading-[45px] md:leading-[55px] lg:leading-[65px]">
            About <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0f8] to-[#0ff]">Me</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="flex justify-center items-start">
          {/* Content */}
          <div className="space-y-5 sm:space-y-6 md:space-y-8 max-w-[770px] w-full">
            <h3 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-4xl text-white leading-[30px] sm:leading-[35px] md:leading-[40px] lg:leading-[45px]">
              I'm a Passionate <span className="text-[#0f8]">Web Developer</span>
            </h3>

            {/* Description Paragraphs */}
            <div className="space-y-3 sm:space-y-4 md:space-y-6 text-[#99a1af] text-[16px] sm:text-[17.5px] md:text-[19px] lg:text-xl leading-[26px] sm:leading-[28px] md:leading-[30px] lg:leading-relaxed">
              <p>
                With over 5 years of experience in web development, I specialize in creating modern, 
                responsive, and user-friendly websites. My expertise spans across front-end and back-end 
                technologies, enabling me to deliver complete web solutions.
              </p>
              <p>
                I'm passionate about clean code, elegant design, and crafting digital experiences that 
                make a difference. Whether it's a complex web application or a simple landing page, I 
                bring creativity and technical excellence to every project.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or mentoring aspiring developers. I believe in continuous 
                learning and staying updated with the latest industry trends.
              </p>
            </div>

            {/* Download CV Button */}
            <div className="pt-4 sm:pt-6 md:pt-8">
              <button className="bg-[#0f8] text-black px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-[10px] sm:rounded-xl font-normal text-[16px] sm:text-[17.5px] md:text-lg inline-flex items-center gap-2 md:gap-3 hover:shadow-[0px_0px_30px_0px_rgba(0,255,136,0.5)] transition-all w-full md:w-auto justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d="M10 12.5V2.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M16.6667 12.5V15.8333C16.6667 16.2754 16.4911 16.6993 16.1785 17.0118C15.866 17.3244 15.442 17.5 15 17.5H5C4.55797 17.5 4.13405 17.3244 3.82149 17.0118C3.50893 16.6993 3.33333 16.2754 3.33333 15.8333V12.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M5.83333 8.33333L10 12.5L14.1667 8.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
                Download CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}