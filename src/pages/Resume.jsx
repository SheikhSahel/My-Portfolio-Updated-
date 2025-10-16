import React from 'react'
import {
  FaLightbulb,
  FaComments,
  FaUsers,
  FaBrain,
  FaHandshake,
  FaTasks,
  FaClock,
  FaLaptopCode,
  FaDatabase,
  FaNodeJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaFigma,
} from 'react-icons/fa'
import {
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiFirebase,
  SiJavascript,
  SiExpress,
  SiAxios,
} from 'react-icons/si'
import { TbBrandRedux } from 'react-icons/tb'

const Resume = () => {
  return (
    <section className="px-4 md:px-12 lg:px-20" pb-8 id="resume">
      <div
        className="max-w-6xl mx-auto rounded-xl pb-8"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        {/* Title */}
        <h2
          className="text-3xl md:text-4xl font-bold mb-8"
          style={{
            background: 'linear-gradient(90deg, #FF6B6B, #FF4E88)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Resume
        </h2>

        {/* ===== Education ===== */}
        <div className="mb-12" data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-2xl font-semibold text-white mb-6">Education</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-white/20 bg-white/5">
              <h4 className="text-lg font-semibold text-[#4BB8FF]">
                Notre Dame University Bangladesh
              </h4>
              <span className="text-white/70 text-sm">Jan 2024 – Present</span>
              <p className="text-white/80">
                Bachelor of Science in Computer Science and Engineering (CSE).
              </p>
            </div>
          </div>
        </div>

        {/* ===== Languages ===== */}
        <div className="mb-12" data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-2xl font-semibold text-white mb-6">Languages</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'HTML', icon: <FaHtml5 /> },
              { name: 'CSS', icon: <FaCss3Alt /> },
              { name: 'Bootstrap', icon: <FaCss3Alt /> },
              { name: 'JavaScript', icon: <SiJavascript /> },
              { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
              { name: 'React Js', icon: <FaReact /> },
              { name: 'Next Js', icon: <SiNextdotjs /> },
            ].map((lang, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-white/20 bg-white/5 flex items-center gap-3"
              >
                <span className="text-[#FF4E88] text-xl">{lang.icon}</span>
                <p className="text-white/80 text-sm">{lang.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
