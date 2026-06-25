'use client';

import { Button } from "@heroui/react";

const Banner = () => {
  return (
    <section className="bg-indigo-700 min-h-[90vh] flex items-center mb-20">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-[#40E0D0] border border-cyan-500/20">
            🚀 Build Your Dream Startup
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mt-6">
            Connect With
            <span className="text-[#40E0D0]"> Talented </span>
            People &
            <span className="text-[#0A6FAF]"> Grow Faster</span>
          </h1>

          <p className="text-gray-400 text-lg mt-6 leading-8">
            StartupForge helps founders and collaborators connect,
            share ideas, and build innovative startups together.
            Find opportunities and turn your vision into reality.
          </p>

          <div className="flex gap-5 mt-10">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#40E0D0] to-[#0A6FAF] text-white font-semibold px-8"
            >
              Get Started
            </Button>

            <Button
              size="lg"
              variant="bordered"
              className="border-cyan-500 text-[#40E0D0]"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Right Side */}
        <div className="hidden lg:flex justify-center">
          <div className="w-[450px] h-[450px] rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 blur-3xl absolute"></div>

          <div className="relative w-[350px] h-[350px] bg-[#112240] border border-cyan-500/20 rounded-3xl shadow-2xl flex items-center justify-center">
            <h2 className="text-5xl font-bold">
              <span className="text-[#40E0D0]">Startup</span>
              <span className="text-[#0A6FAF]">Forge</span>
            </h2>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;
