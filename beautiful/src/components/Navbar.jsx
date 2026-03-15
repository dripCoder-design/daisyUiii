import React from 'react'
import { Sun, Moon, Home,Briefcase, Phone, User, Settings } from 'lucide-react';
import { assets } from '../assets/assets';

const Navbar = ({ isDark, toggleTheme }) => {
   
  return (
    <nav className="navbar sticky top-0 z-50 bg-base-100 shadow-md">
      <div className="navbar-start">
        {/* Mobile dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li><a href="#hero" className="hover:text-primary underline-animation"><Home className="inline w-4 h-4 mr-2" />Home</a></li>
            <li><a href="#services" className="hover:text-primary underline-animation"><Settings className="inline w-4 h-4 mr-2" />Services</a></li>
            <li><a href="#our-work" className="hover:text-primary underline-animation"><Briefcase className="inline w-4 h-4 mr-2" />Our Work</a></li>
            <li><a href="#contact-us" className="hover:text-primary underline-animation"><Phone className="inline w-4 h-4 mr-2" />Contact Us</a></li>
            <li><a href="#about" className="hover:text-primary underline-animation"><User className="inline w-4 h-4 mr-2" />About</a></li>
          </ul>
        </div>

        {/* Logo */}
        <a className="btn btn-ghost text-xl">
          <img
            src={isDark ? assets.logo_green : assets.logo_dark}
            className="w-5 h-5"
            alt="Drip AI Logo"
          />
          <span className="text-secondary">Drip AI</span>
        </a>
      </div>

      {/* Desktop navigation - All items on one line with horizontal icon+text */}
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li><a href="#hero" className="hover:text-primary underline-animation"><Home className="inline w-4 h-4 mr-1" />Home</a></li>
          <li><a href="#services" className="hover:text-primary underline-animation"><Settings className="inline w-4 h-4 mr-1" />Services</a></li>
          <li><a href="#our-work" className="hover:text-primary underline-animation"><Briefcase className="inline w-4 h-4 mr-1" />Our Work</a></li>
          <li><a href="#contact-us" className="hover:text-primary underline-animation"><Phone className="inline w-4 h-4 mr-1" />Contact Us</a></li>
          <li><a href="#about" className="hover:text-primary underline-animation"><User className="inline w-4 h-4 mr-1" />About</a></li>
        </ul>
      </div>

      {/* Theme toggle */}
      <div className="navbar-end">
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-circle"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-warning" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </nav>
  )
}

export default Navbar