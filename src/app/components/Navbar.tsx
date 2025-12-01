"use client";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";
import LoginModal from "./LoginModal";
import React from 'react';

interface NavbarProps {
  handleClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

export default function Navbar({ handleClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const navItems = ["Home", "About", "Works", "Gallery", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-300 ${isScrolled
          ? "bg-[#020617]/80 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">

        <div
          className="cursor-pointer relative w-40 h-10 flex items-center justify-start"
          onClick={(e: any) => handleClick(e, "#home")}
        >
          <Image
            src="/logo.png"
            alt="Logo"
            fill
            className={`object-contain ${isScrolled ? 'invert' : 'invert'}`}
          />
        </div>

        <div className="hidden md:flex gap-8 bg-white/5 px-8 py-3 rounded-full border border-white/10 backdrop-blur-sm">
          {navItems.map((item) => {
            const targetId = `#${item.toLowerCase()}`;
            return (
              <a
                key={item}
                href={targetId}
                onClick={(e) => {
                  handleClick(e, targetId);
                  setIsOpen(false);
                }}
                className="text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-white hover:scale-105 transition-all"
              >
                {item}
              </a>
            );
          })}
        </div>

        <a href="/CV_Aristo_Talin.pdf" download className="hidden md:flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full text-xs font-bold hover:bg-white hover:text-black transition-all">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          RESUME
        </a>

        <div className="hidden md:block">
          <LoginModal />
        </div>

        <div className="flex md:hidden items-center gap-4">
          <div className="scale-75 origin-right"><LoginModal /></div>
          <button className="text-white text-2xl" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#020617] border-b border-white/10 p-6 flex flex-col gap-4 md:hidden shadow-2xl animate-in slide-in-from-top-5">
          {navItems.map((item) => {
            const targetId = `#${item.toLowerCase()}`;
            return (
              <a
                key={item}
                href={targetId}
                onClick={(e) => {
                  handleClick(e, targetId);
                  setIsOpen(false);
                }}
                className="text-left py-3 border-b border-white/5 text-slate-300 hover:text-white hover:pl-2 transition-all font-bold uppercase"
              >
                {item}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
}