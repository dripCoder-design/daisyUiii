import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div 
    className="hero min-h-screen"
    style={{
      backgroundImage: `url(${assets.bg2})`
    }}
  >
    <div className="hero-overlay bg-opacity-60"></div>
    <div className="hero-content text-neutral-content text-center">
      <div className="max-w-2xl mx-auto px-4">
        <h3 className="mb-6 text-5xl font-bold">Crafting Digital Solutions, From Modern Web Apps to Practical Classroom Tools</h3>
        <p className="mb-8 text-lg leading-relaxed">
        Full-Stack Developer & Educator specializing in building fast, beautiful, and user-friendly applications. I bridge the gap between cutting-edge technology and practical, real-world needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn btn-primary btn-lg px-8">View My Work</button>
          <button className="btn btn-outline btn-lg px-8 text-white border-white hover:bg-white hover:text-gray-800">
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Hero