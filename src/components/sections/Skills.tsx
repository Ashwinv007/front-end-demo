import svgPaths from "../../imports/svg-v1rkyese11";

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function SkillCard({ icon, title, description }: SkillCardProps) {
  return (
    <div className="bg-[#111] border border-[#1f1f1f] rounded-[12px] sm:rounded-[15px] md:rounded-[20px] p-5 sm:p-6 md:p-8 hover:border-[#0f8] transition-all group">
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-[10px] sm:rounded-xl mb-4 sm:mb-4 md:mb-6 flex items-center justify-center" 
           style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
        {icon}
      </div>
      <h3 className="text-[19px] sm:text-[22px] md:text-2xl text-white mb-2 sm:mb-3 md:mb-4">{title}</h3>
      <p className="text-[#99a1af] text-[15px] sm:text-[16px] md:text-lg leading-[24px] sm:leading-[26px] md:leading-relaxed">{description}</p>
    </div>
  );
}

export default function Skills() {
  const skills = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32">
          <path d={svgPaths.p1f27b5c0} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p840b880} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p29564b00} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </svg>
      ),
      title: "Frontend Development",
      description: "Expert in building responsive, modern user interfaces using React, Next.js, Vue.js, and cutting-edge CSS frameworks like Tailwind CSS."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32">
          <path d={svgPaths.p27fd0e80} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p21315c00} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p263d100} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </svg>
      ),
      title: "Backend Development",
      description: "Proficient in Node.js, Express, MongoDB, and building RESTful APIs. Creating scalable server-side applications with best practices."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 20 20">
          <path d={svgPaths.p25677470} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </svg>
      ),
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful user experiences with Figma. Understanding of design principles, typography, and user-centered design."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32">
          <path d={svgPaths.p26ab5000} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p362f5e00} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p26b4fb80} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </svg>
      ),
      title: "Mobile Development",
      description: "Building cross-platform mobile applications using React Native and Flutter. Creating native experiences for iOS and Android."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 20 20">
          <path d={svgPaths.pbf3e180} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pbb8dfc0} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p5272800} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </svg>
      ),
      title: "Version Control",
      description: "Expert in Git workflows, GitHub, and collaborative development. Managing complex projects with branching strategies and CI/CD."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 20 20">
          <path d={svgPaths.p3158cb00} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p30d40500} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p32186a00} stroke="#00ff88" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </svg>
      ),
      title: "Web Performance",
      description: "Optimizing websites for speed, accessibility, and SEO. Implementing best practices for Core Web Vitals and lighthouse scores."
    }
  ];

  return (
    <section id="skills" className="relative bg-[#050505] py-10 sm:py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-20">
          <p className="text-[#0f8] text-[16px] sm:text-[17.5px] md:text-xl tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">Expertise</p>
          <div className="w-[70px] sm:w-[80px] md:w-[100px] h-[3px] sm:h-[4px] md:h-[5px] bg-gradient-to-r from-[#0f8] to-[#0ff] mx-auto mb-5 sm:mb-6 md:mb-8" />
          <h2 className="text-[32px] sm:text-[40px] md:text-[50px] lg:text-6xl font-normal text-white leading-[38px] sm:leading-[45px] md:leading-[55px] lg:leading-[65px]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0f8] to-[#0ff]">Skills</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-8">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}