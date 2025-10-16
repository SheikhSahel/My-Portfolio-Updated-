import React, { useState, useRef, useEffect } from 'react'
import {
  FaLinkedin,
  FaGithub,
  FaReact,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { SiPandora } from 'react-icons/si'
import dp from '../img/dp.PNG'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const contentRef = useRef(null)
  const [maxHeight, setMaxHeight] = useState('0px')
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  )
  
  useEffect(() => {
    if (contentRef.current) {
      if (windowWidth >= 1024) {
        setMaxHeight('none')
        setIsOpen(false)
      } else {
        setMaxHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px')
      }
    }
  }, [isOpen, windowWidth])

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div
      className="w-full lg:fixed lg:w-96 md:p-6 p-4 rounded-[2.5rem] shadow-2xl overflow-hidden backdrop-blur-xl relative"
      style={{
        background: 'rgba(24, 24, 27, 0.85)',
        border: '1px solid #2563EB',
      }}
      data-aos="fade-down"
    >

      {/* Profile Image + Name */}
      <div className="flex lg:block justify-around items-center">
        <div>
          <img
            src={dp}
            alt="Sheikh Sahel"
            className="w-24 h-24 sm:w-28 sm:h-28 lg:w-40 lg:h-40 mx-auto rounded-full object-cover mb-4 border-4 border-[#2563EB] shadow-lg"
          />
        </div>
        <div className="text-center lg:mt-2">
          <h2 className="text-[#F3F4F6] text-lg sm:text-xl lg:text-2xl font-bold">
            Sheikh Sahel
          </h2>
          <p className="text-[#A1A1AA] font-semibold mt-1 text-sm sm:text-base">
            Frontend Web Developer
          </p>
        </div>
      </div>

      {/* Toggle button on mobile */}
      {windowWidth < 1024 && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 text-white px-5 py-3 rounded-full bg-black/40 hover:bg-black/50 transition"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <>
                <FaChevronUp /> Hide Info
              </>
            ) : (
              <>
                <FaChevronDown /> Show Info
              </>
            )}
          </button>
        </div>
      )}

      {/* Content */}
      <div
        ref={contentRef}
        className="mt-6 space-y-6 overflow-hidden lg:block"
        style={{
          maxHeight: maxHeight,
          opacity: windowWidth >= 1024 || isOpen ? 1 : 0,
          transition: 'max-height 0.4s ease, opacity 0.4s ease',
        }}
      >
        {/* Roles */}
  <div className="flex flex-col gap-3 border-b border-gray-700 pb-6">
          <span className="flex items-center gap-2 bg-[#23272F]/60 text-[#F3F4F6] px-4 py-1 rounded-lg text-sm">
            <FaReact className="text-[#61DBFB]" />
            Tech-Forward & Creative
          </span>
          <span className="flex items-center gap-2 bg-[#23272F]/60 text-[#F3F4F6] px-4 py-1 rounded-lg text-sm">
            <SiPandora className="w-2 h-2 rounded-full bg-[#9C6BFF]" />
            Client Value Oriented
          </span>
          <span className="flex items-center gap-2 bg-[#23272F]/60 text-[#F3F4F6] px-4 py-1 rounded-lg text-sm">
            <span className="w-2 h-2 rounded-full bg-[#FFB74B]" />
            Frontend Developer
          </span>
        </div>

        {/* Contact */}
  <div className="space-y-6 border-b border-gray-700 pb-8 pt-2">
          <div className="flex items-center gap-4 p-3 rounded-lg shadow-lg bg-[#23272F]/60">
            <FiMail className="text-[#4BB8FF] text-3xl" />
            <div>
              <h1 className="text-[#F3F4F6] font-semibold">Email</h1>
              <a
                href="mailto:sheikhsahel513@gmail.com"
                className="text-[#A1A1AA] hover:underline break-all"
              >
                sheikhsahel513@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 rounded-lg shadow-lg bg-[#23272F]/60">
            <FiPhone className="text-[#25D366] text-3xl" />
            <div>
              <h1 className="text-[#F3F4F6] font-semibold">WhatsApp</h1>
              <a
                href="https://wa.me/8801715991067"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A1A1AA] hover:underline"
              >
                +8801715991067
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 rounded-lg shadow-lg bg-[#23272F]/60">
            <FiMapPin className="text-[#FF6B6B] text-3xl" />
            <div>
              <h1 className="text-[#F3F4F6] font-semibold">Address</h1>
              <p className="text-[#A1A1AA]">Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Social Links */}
  <div className="flex flex-wrap justify-center gap-4 mt-6">
          <a
            href="https://www.linkedin.com/in/sk-sahel/"
            className="text-[#4BB8FF] hover:text-[#1E40AF] transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={36} />
          </a>
          <a
            href="https://github.com/SheikhSahel"
            className="text-[#4BB8FF] hover:text-[#1E40AF] transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={36} />
          </a>
        </div>
      </div>
    </div>
  )
}
