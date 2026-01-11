"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaPython, FaReact, FaNodeJs, FaJava, FaDocker } from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiOpencv, SiTailwindcss, SiMongodb, SiMysql, SiGooglecloud } from "react-icons/si";

const OrbitingSkills = () => {
  return (
    <div className="relative flex items-center justify-center w-[600px] h-[600px] scale-75 md:scale-100">
      
      {/* Central Star: You / Core Tech */}
      <div className="absolute z-10 p-6 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full shadow-2xl shadow-blue-500/50 animate-pulse">
        <span className="text-3xl font-bold text-white">PG</span>
      </div>

      {/* --- Inner Orbit (Fast) --- */}
      <div className="absolute w-[250px] h-[250px] border border-slate-200 rounded-full animate-spin-slow-reverse opacity-80">
        {/* Icons placed at specific angles using absolute positioning */}
        <SkillIcon icon={<SiNextdotjs />} angle="top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <SkillIcon icon={<SiTypescript />} angle="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" />
        <SkillIcon icon={<SiTailwindcss />} angle="top-1/2 right-0 translate-x-1/2 -translate-y-1/2" />
        <SkillIcon icon={<SiOpencv />} angle="top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* --- Middle Orbit (Medium) --- */}
      <div className="absolute w-[400px] h-[400px] border border-slate-200 rounded-full animate-spin-slow opacity-60">
        <SkillIcon icon={<FaReact />} angle="top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" reverse />
        <SkillIcon icon={<FaNodeJs />} angle="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" reverse />
        <SkillIcon icon={<SiMongodb />} angle="top-1/2 right-0 translate-x-1/2 -translate-y-1/2" reverse />
        <SkillIcon icon={<FaJava />} angle="top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" reverse />
        {/* Diagonals */}
        <SkillIcon icon={<SiGooglecloud />} angle="top-[15%] left-[15%]" reverse />
        <SkillIcon icon={<SiMysql />} angle="bottom-[15%] right-[15%]" reverse />
      </div>

      {/* --- Outer Orbit (Slow) --- */}
      <div className="absolute w-[550px] h-[550px] border border-dashed border-slate-200 rounded-full animate-spin-slower opacity-40">
        <SkillIcon icon={<FaPython />} angle="top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <SkillIcon icon={<FaDocker />} angle="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" />
      </div>
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-20 -z-10"></div>
    </div>
  );
};

// Helper component to keep icons upright while orbit spins
const SkillIcon = ({ icon, angle, reverse = false }: { icon: React.ReactNode, angle: string, reverse?: boolean }) => (
  <div className={`absolute ${angle}`}>
    <div className={`p-3 bg-white shadow-md rounded-full text-slate-700 text-xl md:text-2xl ${reverse ? 'animate-spin-slow' : 'animate-spin-slow-reverse'}`}>
      {icon}
    </div>
  </div>
);

export default OrbitingSkills;