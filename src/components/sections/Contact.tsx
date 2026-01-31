"use client";

import { useState } from "react";
import svgPaths from "../../imports/svg-ke8q74bfc8";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="relative bg-[#050505] py-10 sm:py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-20">
          <p className="text-[#0f8] text-[16px] sm:text-[17.5px] md:text-xl tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">Contact</p>
          <div className="w-[70px] sm:w-[80px] md:w-[100px] h-[3px] sm:h-[4px] md:h-[5px] bg-gradient-to-r from-[#0f8] to-[#0ff] mx-auto mb-5 sm:mb-6 md:mb-8" />
          <h2 className="text-[32px] sm:text-[40px] md:text-[50px] lg:text-6xl font-normal text-white leading-[38px] sm:leading-[45px] md:leading-[55px] lg:leading-[65px]">
            Get In <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0f8] to-[#0ff]">Touch</span>
          </h2>
        </div>

        {/* Contact Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-16">
          {/* Left Side - Contact Info */}
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            <div>
              <h3 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-4xl text-white mb-3 sm:mb-4 md:mb-6 leading-[30px] sm:leading-[35px] md:leading-[40px] lg:leading-[45px]">Let's Work Together</h3>
              <p className="text-[#99a1af] text-[16px] sm:text-[17.5px] md:text-[19px] lg:text-xl leading-[26px] sm:leading-[28px] md:leading-[30px] lg:leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part 
                of your vision. Feel free to reach out through the contact form or connect with me 
                directly.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              {/* Email */}
              <div className="bg-[#111] border border-[#1f1f1f] rounded-[12px] sm:rounded-[15px] md:rounded-[20px] p-4 sm:p-5 md:p-6 flex items-center gap-3 sm:gap-4 md:gap-6 hover:border-[#0f8] transition-all">
                <div className="w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] rounded-[10px] sm:rounded-xl flex items-center justify-center flex-shrink-0"
                     style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24">
                    <path d={svgPaths.p9c60400} stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p2bf8f980} stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#99a1af] mb-0.5 md:mb-1 text-[14px] sm:text-[15px] md:text-base">Email</p>
                  <p className="text-white text-[15px] sm:text-[16px] md:text-[17.5px] lg:text-xl">ashwinv7527@gmail.com</p>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-[#111] border border-[#1f1f1f] rounded-[12px] sm:rounded-[15px] md:rounded-[20px] p-4 sm:p-5 md:p-6 flex items-center gap-3 sm:gap-4 md:gap-6 hover:border-[#0f8] transition-all">
                <div className="w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] rounded-[10px] sm:rounded-xl flex items-center justify-center flex-shrink-0"
                     style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24">
                    <path d={svgPaths.p3a2d4980} stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#99a1af] mb-0.5 md:mb-1 text-[14px] sm:text-[15px] md:text-base">Phone</p>
                  <p className="text-white text-[15px] sm:text-[16px] md:text-[17.5px] lg:text-xl">+91 8078514587</p>
                </div>
              </div>

              {/* Location */}
              <div className="bg-[#111] border border-[#1f1f1f] rounded-[12px] sm:rounded-[15px] md:rounded-[20px] p-4 sm:p-5 md:p-6 flex items-center gap-3 sm:gap-4 md:gap-6 hover:border-[#0f8] transition-all">
                <div className="w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] rounded-[10px] sm:rounded-xl flex items-center justify-center flex-shrink-0"
                     style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 255, 136, 0.2) 0%, rgba(0, 255, 255, 0.2) 100%)" }}>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24">
                    <path d={svgPaths.p27c543b0} stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p2d59bff0} stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#99a1af] mb-0.5 md:mb-1 text-[14px] sm:text-[15px] md:text-base">Location</p>
                  <p className="text-white text-[15px] sm:text-[16px] md:text-[17.5px] lg:text-xl">Trivandrum, Kerala, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-[#111] border border-[#1f1f1f] rounded-[12px] sm:rounded-[15px] md:rounded-[20px] p-5 sm:p-6 md:p-10">
            <h3 className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-3xl text-white mb-5 sm:mb-6 md:mb-8">Send Me a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 md:space-y-6">
              {/* Name Input */}
              <div>
                <label className="block text-[#99a1af] text-[16px] sm:text-[17.5px] md:text-xl mb-2 md:mb-3">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#0a0a0a] border border-[#1f1f1f] rounded-[10px] sm:rounded-xl px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-4 text-white text-[15px] sm:text-[16px] md:text-lg focus:border-[#0f8] focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-[#99a1af] text-[16px] sm:text-[17.5px] md:text-xl mb-2 md:mb-3">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#0a0a0a] border border-[#1f1f1f] rounded-[10px] sm:rounded-xl px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-4 text-white text-[15px] sm:text-[16px] md:text-lg focus:border-[#0f8] focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label className="block text-[#99a1af] text-[16px] sm:text-[17.5px] md:text-xl mb-2 md:mb-3">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full bg-[#0a0a0a] border border-[#1f1f1f] rounded-[10px] sm:rounded-xl px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-4 text-white text-[15px] sm:text-[16px] md:text-lg placeholder:text-[rgba(255,255,255,0.66)] focus:border-[#0f8] focus:outline-none transition-colors resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#0f8] text-black py-2.5 sm:py-3 md:py-4 rounded-[10px] sm:rounded-xl text-[16px] sm:text-[17.5px] md:text-xl font-normal hover:shadow-[0px_0px_30px_0px_rgba(0,255,136,0.5)] transition-all inline-flex items-center justify-center gap-2 md:gap-3"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.p7de2100} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p31491280} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#1f1f1f] mt-10 sm:mt-12 md:mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 md:pt-[60px]">
          {/* Top Section */}
          <div className="flex flex-col gap-[12px] sm:gap-[15px] md:gap-[20px] mb-8 sm:mb-10 md:mb-[60px]">
            <h4 className="text-[19px] sm:text-[22px] md:text-[25px] leading-[26px] sm:leading-[30px] md:leading-[35px] text-white">Ashwin V</h4>
            <div className="text-[#99a1af] text-[15px] sm:text-[16px] md:text-[17.5px] lg:text-[20px] leading-[24px] sm:leading-[26px] md:leading-[30px]">
              <p>Creating beautiful, functional web experiences that make a difference. Let's build</p>
              <p>something amazing together.</p>
            </div>
            <div className="flex gap-[12px] sm:gap-[15px] md:gap-[20px] pt-[12px] sm:pt-[15px] md:pt-[20px]">
              <button className="bg-[#111] border border-[#1f1f1f] w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] rounded-[12.5px] hover:border-[#0f8] transition-colors flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.pbf3e180} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p5272800} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </button>
              <button className="bg-[#111] border border-[#1f1f1f] w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] rounded-[12.5px] hover:border-[#0f8] transition-colors flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.peba4c00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M5 7.5H1.66667V17.5H5V7.5Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p25677470} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </button>
              <button className="bg-[#111] border border-[#1f1f1f] w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] rounded-[12.5px] hover:border-[#0f8] transition-colors flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.p24d83580} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.pd919a80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-[#1f1f1f] pt-5 sm:pt-6 md:pt-[31px] pb-7 sm:pb-8 md:pb-[45px]">
            <div className="text-center text-[#99a1af] text-[13px] sm:text-[15px] md:text-[17.5px] leading-[20px] sm:leading-[22px] md:leading-[25px]">
              <p className="mb-[6px] sm:mb-[8px] md:mb-[10px]">© 2026 Ashwin V. All rights reserved.</p>
              <p>Made with  Next.JS, TypeScript and  Postgres</p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}