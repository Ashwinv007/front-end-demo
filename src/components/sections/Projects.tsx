"use client";

import { useState } from "react";
import imgImageWFull from "figma:asset/c48b81fbd4b04dc579f191df58e19d11055dc268.png";
import imgImageWFull1 from "figma:asset/6e885145e797676ff1f3ac8151d7a4b2e674a6c2.png";
import imgImageWFull2 from "figma:asset/d84ed7b07a59a26a6ccb4accde185363791502f5.png";
import imgImageWFull3 from "figma:asset/5faaf628f75610cf44034156256ad3d6bcf8fe7e.png";
import imgImageWFull4 from "figma:asset/48ff22a4701b05cd4730455645d7575619bcda8c.png";
import imgImageWFull5 from "figma:asset/7afa4f3172f0807614cd315ca16042853b5f9aa9.png";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
}

function ProjectCard({ image, title, description, tags }: ProjectCardProps) {
  return (
    <div className="bg-[#111] border border-[#1f1f1f] rounded-[12px] sm:rounded-[15px] md:rounded-[20px] overflow-hidden hover:border-[#0f8] transition-all group relative">
      {/* Project Image */}
      <div className="relative h-[220px] sm:h-[250px] md:h-[320px] overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      {/* Project Details */}
      <div className="p-5 sm:p-6 md:p-8 pb-20 sm:pb-24 md:pb-28">
        <h3 className="text-[18px] sm:text-[20px] md:text-2xl text-white mb-2 sm:mb-3 md:mb-4">{title}</h3>
        <p className="text-[#99a1af] text-[15px] sm:text-[16px] md:text-lg mb-3 sm:mb-4 md:mb-6 leading-[24px] sm:leading-[26px] md:leading-relaxed">{description}</p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4 md:mb-6">
          {tags.map((tag, index) => (
            <span 
              key={index}
              className="bg-[#1f1f1f] text-[#0f8] px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-[12px] sm:text-[13px] md:text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-2.5 sm:gap-3 md:gap-4 absolute bottom-5 sm:bottom-6 md:bottom-8 left-5 sm:left-6 md:left-8 right-5 sm:right-6 md:right-8">
          <button className="border border-[#0f8] text-[#0f8] px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-[10px] sm:rounded-xl hover:bg-[#0f8] hover:text-black transition-all text-[14px] sm:text-[15px] md:text-base">
            Demo
          </button>
          <button className="border border-[#0f8] text-[#0f8] px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-[10px] sm:rounded-xl hover:bg-[#0f8] hover:text-black transition-all text-[14px] sm:text-[15px] md:text-base">
            Source
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const projects = [
    {
      image: imgImageWFull5,
      title: "Modern E-commerce Platform",
      description: "A full-featured e-commerce solution with payment integration and admin dashboard.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      category: "Web"
    },
    {
      image: imgImageWFull4,
      title: "Portfolio Website Design",
      description: "Creative portfolio website with smooth animations and modern UI.",
      tags: ["Next.js", "Tailwind", "Framer Motion"],
      category: "Design"
    },
    {
      image: imgImageWFull3,
      title: "Mobile Banking App UI",
      description: "Intuitive mobile banking interface with seamless user experience.",
      tags: ["React Native", "Firebase", "UI/UX"],
      category: "Mobile"
    },
    {
      image: imgImageWFull2,
      title: "Corporate Website",
      description: "Professional corporate website with CMS integration.",
      tags: ["WordPress", "PHP", "MySQL"],
      category: "Web"
    },
    {
      image: imgImageWFull1,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for managing multiple social media accounts.",
      tags: ["Vue.js", "Express", "Chart.js"],
      category: "Web"
    },
    {
      image: imgImageWFull,
      title: "Fitness App Design",
      description: "Modern fitness tracking app with workout plans and nutrition guides.",
      tags: ["Figma", "UI/UX", "Prototyping"],
      category: "Design"
    }
  ];

  const filters = ["All", "Web", "Mobile", "Design"];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="relative bg-[#050505] py-10 sm:py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="text-[#0f8] text-[16px] sm:text-[17.5px] md:text-xl tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">Portfolio</p>
          <div className="w-[70px] sm:w-[80px] md:w-[100px] h-[3px] sm:h-[4px] md:h-[5px] bg-gradient-to-r from-[#0f8] to-[#0ff] mx-auto mb-5 sm:mb-6 md:mb-8" />
          <h2 className="text-[28px] sm:text-[32px] md:text-[50px] lg:text-6xl font-normal text-white mb-6 sm:mb-8 md:mb-12 leading-[34px] sm:leading-[38px] md:leading-[55px] lg:leading-[65px]">
            My Recent <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0f8] to-[#0ff]">Projects</span>
          </h2>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-5 mb-8 sm:mb-10 md:mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-[10px] sm:rounded-xl text-[14px] sm:text-[16px] md:text-lg transition-all ${
                activeFilter === filter
                  ? "bg-[#0f8] text-black shadow-[0px_0px_20px_0px_rgba(0,255,136,0.3)]"
                  : "bg-[#111] text-[#d1d5dc] border border-[#1f1f1f] hover:border-[#0f8]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={index}
              image={project.image}
              title={project.title}
              description={project.description}
              tags={project.tags}
              category={project.category}
            />
          ))}
        </div>
      </div>
    </section>
  );
}