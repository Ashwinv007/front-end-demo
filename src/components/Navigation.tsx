"use client";

import { useState } from "react";
import svgPaths from "../imports/svg-88luamv7zi";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation - Hidden on mobile/tablet */}
      <nav className="hidden lg:block fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-[#1f1f1f]">
        {/* Header removed */}
      </nav>

      {/* Mobile/Tablet Navigation */}
      <nav className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#050505]/95 backdrop-blur-md border-b border-[#1f1f1f]">
        <div className="hidden px-6 py-4 flex items-center justify-between">
          <h2 className="text-white text-[20px] leading-[30px] font-['Inter'] font-normal">I'm Ashwin V</h2>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.pb00c9c80} stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#050505] border-b border-[#1f1f1f]">
            <div className="px-6 py-6 flex flex-col gap-4">
              <a 
                href="#hero" 
                onClick={() => setIsMenuOpen(false)}
                className="text-[#99a1af] hover:text-[#0f8] transition-colors text-[17.5px] leading-[25px] py-2"
              >
                Home
              </a>
              <a 
                href="#about" 
                onClick={() => setIsMenuOpen(false)}
                className="text-[#99a1af] hover:text-[#0f8] transition-colors text-[17.5px] leading-[25px] py-2"
              >
                About
              </a>
              <a 
                href="#skills" 
                onClick={() => setIsMenuOpen(false)}
                className="text-[#99a1af] hover:text-[#0f8] transition-colors text-[17.5px] leading-[25px] py-2"
              >
                Skills
              </a>
              <a 
                href="#projects" 
                onClick={() => setIsMenuOpen(false)}
                className="text-[#99a1af] hover:text-[#0f8] transition-colors text-[17.5px] leading-[25px] py-2"
              >
                Projects
              </a>
              <a 
                href="#contact" 
                onClick={() => setIsMenuOpen(false)}
                className="text-[#99a1af] hover:text-[#0f8] transition-colors text-[17.5px] leading-[25px] py-2"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}