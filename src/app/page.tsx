"use client";

import { useRef, useLayoutEffect, useState, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Lenis from "lenis";
import dynamic from 'next/dynamic';
import {
  FaGithub, FaLinkedin, FaInstagram, FaEnvelope,
  FaGraduationCap, FaUsers, FaYoutube,
  FaFigma, FaExternalLinkAlt, FaBriefcase, FaHandshake, FaLaptopCode, FaTiktok
} from "react-icons/fa";

import Navbar from "./components/Navbar";

gsap.registerPlugin(ScrollTrigger);


const DynamicGridBackground = dynamic(() => import('./components/GlobalGridBackground'), {
  ssr: false,
});

const colorMap: { [key: string]: { hex: string, tw: string } } = {
  "blue": { hex: "#00e6e6", tw: "cyan" },
  "purple": { hex: "#a855f7", tw: "purple" },
  "pink": { hex: "#ec4899", tw: "pink" },
  "orange": { hex: "#f97316", tw: "orange" },
  "cyan": { hex: "#06b6d4", tw: "cyan" }
};

let lenisInstance: Lenis | null = null;

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);

  const gallerySectionRef = useRef<HTMLDivElement>(null);
  const galleryContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const worksSectionRef = useRef<HTMLDivElement>(null);
  const worksBgGradientRef = useRef<HTMLDivElement>(null);

  const [galleryMousePos, setGalleryMousePos] = useState({ x: 0, y: 0 });

  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (lenisInstance) {
      const targetElement = document.getElementById(targetId.substring(1));
      if (targetElement) {
        lenisInstance.scrollTo(targetElement, {
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    }
  }, []);


  useEffect(() => {
    const lenis = new Lenis({
      duration: 14.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisInstance = lenis;

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    lenis.on('scroll', ({ progress }: { progress: number }) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress * 100}%`;
      }
    });

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  useEffect(() => {
    const galleryElement = gallerySectionRef.current;

    const moveMouse = (e: MouseEvent) => {
      if (galleryElement) {
        const rect = galleryElement.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          const normalizedX = (e.clientX - rect.left) / rect.width;
          const normalizedY = (e.clientY - rect.top) / rect.height;

          setGalleryMousePos({
            x: (normalizedX - 0.5) * 25,
            y: (normalizedY - 0.5) * 25
          });
        } else {
          setGalleryMousePos({ x: 0, y: 0 });
        }
      }
    };
    window.addEventListener("mousemove", moveMouse);
    return () => window.removeEventListener("mousemove", moveMouse);
  }, []);

  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3;
    const rotateY = ((x - centerX) / centerX) * 3;
    gsap.to(card, { rotateX: rotateX, rotateY: rotateY, scale: 1.01, duration: 0.2, ease: "power1.out" });
  };
  const resetTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.4, ease: "power1.out" });
  };


  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      const sections = [
        { id: "#home", color: "#020617" },
        { id: "#about", color: "#0F172A" },
        { id: "#experience", color: "#050505" },
        { id: "#works", color: "#050505" },
        { id: "#gallery", color: "#000000" },
        { id: "#contact", color: "#F0F0F0" }
      ];
      sections.forEach(({ id, color }) => {
        gsap.to(bgRef.current, {
          backgroundColor: color,
          scrollTrigger: {
            trigger: id,
            start: "top center",
            end: "bottom center",
            toggleActions: "play reverse play reverse",
          }
        });
      });

      gsap.to("#experience-overlay", {
        opacity: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: "#works",
          start: "top 95%",
          end: "top 70%",
          scrub: true,
        }
      });
      gsap.set("#experience-overlay", { opacity: 0.15 });

      if (gridBgRef.current) {
        gsap.to(gridBgRef.current, {
          opacity: 0,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 80%",
            end: "top 40%",
            scrub: true,
          }
        });
        gsap.set(gridBgRef.current, { opacity: 1 });
      }

      gsap.from(".hero-anim", { y: 50, opacity: 0, duration: 1.2, stagger: 0.1, ease: "power3.out", delay: 0.2 });
      gsap.to(".marquee-text", { xPercent: -50, repeat: -1, duration: 15, ease: "linear" });

      gsap.utils.toArray('.project-row').forEach((row: any) => {
        gsap.from(row, { y: 30, opacity: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: row, start: "top 85%" } });
      });
      gsap.from(".timeline-line", { height: 0, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: "#experience", start: "top 70%" } });

      const scrollContainer = galleryContainerRef.current;
      const gallerySection = gallerySectionRef.current;
      if (scrollContainer && gallerySection) {
        const totalWidth = scrollContainer.scrollWidth;
        const amountToScroll = totalWidth - window.innerWidth;
        gsap.to(scrollContainer, { x: -amountToScroll, ease: "none", scrollTrigger: { trigger: gallerySection, pin: true, scrub: 1, end: () => "+=" + amountToScroll, invalidateOnRefresh: true, anticipatePin: 1 } });

        gsap.to(".gallery-bg-text", { xPercent: -20, ease: "none", scrollTrigger: { trigger: gallerySection, scrub: 1, start: "top top", end: "bottom bottom" } });
      }

      if (worksBgGradientRef.current) {
        gsap.to(worksBgGradientRef.current, {
          backgroundPosition: "200% 0%",
          ease: "none",
          duration: 10,
          repeat: -1,
          yoyo: true,
          scrollTrigger: {
            trigger: worksSectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      }

      const mainSections = gsap.utils.toArray("section");
      mainSections.forEach((section: any) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none reverse",
          }
        });
        tl.from(section, { opacity: 0, y: 50, duration: 1.2, ease: "power3.out" }, 0);
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);


  const experiences = [
    { year: "2023-2024", role: "ASDOS", title: "Asisten Dosen", uni: "Jaringan Komputer, Dasar Dasar Pemrograman, dan Matematika Diskrit", icon: FaGraduationCap, color: "blue" },
    { year: "2023-2024", role: "Sekretaris", title: "BPMF", uni: "Sekretaris Badan Perwakilan Mahasiswa", icon: FaHandshake, color: "purple" },
    { year: "2024", role: "Sekretaris", title: "FTI DAYS", uni: "Sekretaris", icon: FaUsers, color: "pink" },
    { year: "2024-2025", role: "Ketua", title: "BPMF", uni: "Ketua", icon: FaBriefcase, color: "orange" },
    { year: "2025", role: "Ketua", title: "FTI DAYS", uni: "Ketua", icon: FaLaptopCode, color: "cyan" }
  ];

  const projects = [
    { id: "01", title: "CleanJek", desc: "Website layanan kebersihan dengan framwork laravel dengan fitur pilih layanan -> checkout -> Payment -> Confirm Order -> Riwayat", tech: "Laravel", img: "/cleanjek.png", links: [{ type: "github", url: "https://github.com/Aristoabd/cleanjek" }, { type: "Demo Video", url: "https://youtu.be/44MDuTXh1DM?si=ShkUnkqjX5mduOeT" }] },
    { id: "02", title: "Desa Wisata Kemetul", desc: "Website informasi yang memperkenalkan desa wisata dengan fitur lengkap (Login, CRUD, Profile). Design website yang bertemakan natural dan elegan.", tech: "PHP Native", img: "/kemetul.png", links: [{ type: "github", url: "https://github.com/Aristoabd/desa_kemetul" }, { type: "Demo Video", url: "https://youtu.be/Mm9F3SwXK6c?si=jYNp7_h5QGwSEs2c" }] },
    { id: "03", title: "Movie App", desc: "Aplikasi pencarian film interaktif yang terintegrasi dengan OMDb API. Fitur pencarian real-time, filter data, dan desain responsif.", tech: "React.js", img: "/movieapp.png", links: [{ type: "github", url: "https://github.com/Aristoabd/movie-app" }, { type: "vercel", url: "https://movieapp-aristo.vercel.app/" }] },
    { id: "04", title: "Cleaning Mastery", desc: "Studi kasus perancangan antarmuka pengguna untuk meningkatkan pengalaman user dalam menggunakan aplikasi kebersihan. Dimulai dari wireframing, high-fidelity design, hingga interactive prototyping.", tech: "Figma", img: "/cleaningmastery.jpg", links: [{ type: "figma", url: "https://www.figma.com/proto/Dmx5s6dGuNfuIOWILtm05a/WireFrame?node-id=217-18&p=f&t=LnqvVV6zJ3dhjT4J-1&scaling=scale-down&content-scaling=fixed&page-id=209%3A713&starting-point-node-id=209%3A714&show-proto-sidebar=1" }] },
  ];

  const galleryImages = [
    { src: "/pembicara.jpg", title: "Pembicara LDKM", sub: "Event 2023" },
    { src: "/drum1.JPG", title: "Drum Session", sub: "Music Gig" },
    { src: "/demo.JPG", title: "Aksi Mahasiswa", sub: "Hackathon" },
    { src: "/bass.JPG", title: "Bass Performance", sub: "Live Stage" }
  ];

  return (
    <div ref={bgRef} className="font-sans bg-[#020617] transition-colors duration-1000 ease-out overflow-x-hidden">


      <div ref={gridBgRef} className="fixed inset-0 z-0 opacity-100 transition-opacity duration-1000">
        <DynamicGridBackground />
      </div>

      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 z-[9999]" ref={progressBarRef} style={{ width: '0%' }}></div>

      <Navbar handleClick={handleClick} />

      <div className="fixed inset-0 z-[90] pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

      <div ref={containerRef} className="relative z-[100]">

        <section id="home" className="h-screen relative flex flex-col justify-center items-center text-center px-4 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20" style={{ background: `radial-gradient(circle at center, rgba(0, 230, 230, 0.1) 0%, rgba(2, 6, 23, 0) 70%)` }}></div>

          <div className="hero-anim relative z-10 flex flex-col items-center justify-center mix-blend-screen">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-tighter text-white transition-transform duration-100 ease-out hover:scale-105" style={{ textShadow: "0 0 30px rgba(0,230,230,0.3)" }}>ARISTO TALIN</h1>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-tighter text-white/90 transition-transform duration-100 ease-out hover:scale-105 mt-0 md:mt-2" style={{ textShadow: "0 0 30px rgba(0,230,230,0.3)" }}>COEPUTRA</h1>
          </div>

          <h2 className="hero-anim text-xl md:text-3xl font-semibold text-slate-300 relative z-10 mt-6 tracking-[0.3em] uppercase">
            Front-end <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 drop-shadow-[0_0_10px_rgba(0,230,230,0.6)]">DEVELOPER</span>
          </h2>

          <div className="hero-anim mt-10 flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-md relative z-50 animate-wiggle shadow-[0_0_20px_rgba(0,230,230,0.2)] hover:scale-105 transition-transform cursor-pointer">
            <span className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_10px_#00e6e6]"></span>
            <span className="font-mono text-white text-sm tracking-widest font-bold">AVAILABLE FOR INTERNSHIP</span>
          </div>

          <div className="absolute bottom-0 w-full border-t border-white/5 bg-[#0F172A]/50 backdrop-blur-sm py-4 overflow-hidden flex z-20">
            <div className="marquee-text whitespace-nowrap flex gap-10 font-mono text-xs text-cyan-400/60 uppercase tracking-widest">
              {[...Array(5)].map((_, i) => (<span key={i}>/// FRONT END DEVELOPER /// REACT /// NEXT.JS /// GSAP /// INTERNSHIP</span>))}
            </div>
          </div>
        </section>

        <section id="about" className="min-h-screen relative flex items-center justify-center p-6 py-32">
          <div className="absolute inset-0 z-0 opacity-10" style={{ background: `radial-gradient(circle at top left, #a855f7 0%, transparent 50%)` }}></div>

          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
            <div className="about-reveal">
              <h2 className="text-5xl md:text-8xl font-bold mb-8 text-white leading-none">
                SIAPA <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 animate-pulse">ARISTO?</span>
              </h2>
            </div>
            <div className="about-reveal">
              <p className="text-xl text-slate-300 leading-relaxed text-justify mb-10 border-l-4 border-cyan-500/50 pl-8">
                Saya Mahasiswa tahun terakhir di Universitas Kristen Satya Wacana jurusan Teknik Informatika. Saya orang yang mudah ber adaptasi, saya bertanggung jawab, dan saya sudah terbiasa berkomunikasi dan bekerja sama dalam tim, hal ini didukung dengan pengalaman saya. Saya orang yang senang berorganisasi dan mengikut kepanitiaan seperti menjadi Ketua Badan Perwakilan Mahasiswa Fakultas(BPMF).
              </p>
              <div className="flex flex-wrap gap-3">
                {['React', 'Next.js', 'TypeScript', 'Tailwind', 'GSAP', 'Three.js', 'Figma', 'Node.js'].map((t, i) => (
                  <span key={i} className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm text-cyan-200 hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all cursor-pointer shadow-none hover:shadow-[0_0_20px_rgba(0,230,230,0.6)]">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="min-h-screen relative py-32 px-6 flex flex-col justify-center border-t border-white/5 overflow-hidden">
          <div id="experience-overlay" className="absolute inset-0 z-0 opacity-15 bg-repeat" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 10 10\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"5\" cy=\"5\" r=\"0.5\" fill=\"rgba(255,255,255,0.1)\"/></svg>')", backgroundSize: '100px 100px' }}></div>

          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="mb-28 text-center reveal-up">
              <h2 className="text-5xl md:text-8xl font-bold text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">MY JOURNEY</h2>
            </div>
            <div className="relative">
              <div className="timeline-line hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 shadow-[0_0_15px_rgba(255,255,255,0.1)]"></div>
              {experiences.map((item, index) => {
                const isEven = index % 2 === 0;
                const colorData = colorMap[item.color] || { hex: "#FFFFFF", tw: "white" };

                return (
                  <div
                    key={index}
                    className={`relative flex flex-col md:flex-row items-center justify-between mb-32 group ${isEven ? '' : 'md:flex-row-reverse'}`}
                  >
                    <div className={`w-full md:w-5/12 mb-8 md:mb-0 relative z-10 ${isEven ? 'md:text-right md:pr-24' : 'md:text-left md:pl-24'}`}>
                      <div className={`hidden md:flex absolute top-5 h-[2px] transition-all duration-500 ease-out items-center ${isEven ? 'right-0 flex-row-reverse' : 'left-0 flex-row'} w-0 group-hover:w-32 bg-white/10`} style={{ boxShadow: 'none', background: colorData.hex }}>
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} style={{ boxShadow: `0 0 15px 1px ${colorData.hex}` }}></div>
                      </div>
                      <h3 className={`text-3xl md:text-5xl font-bold text-white transition-all duration-300 group-hover:scale-105 origin-${isEven ? 'right' : 'left'}`} style={{ color: colorData.hex }}>
                        <span className="group-hover:drop-shadow-[0_0_15px_currentColor] transition-all duration-300">{item.title}</span>
                      </h3>
                      <p className="text-slate-400 text-lg mt-2 group-hover:text-white transition-colors tracking-wide">{item.uni}</p>
                    </div>

                    <div className="absolute left-0 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                      <div className={`absolute w-full h-full rounded-full bg-white/10 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-700`} style={{ background: colorData.hex, opacity: 0.05 }}></div>
                      <div className={`w-16 h-16 bg-[#000000] border-2 border-white/10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-125 relative z-10 shadow-[0_0_20px_-5px_rgba(255,255,255,0.1)]`} style={{ borderColor: colorData.hex, boxShadow: `0 0 30px -5px ${colorData.hex}` }}>
                        <item.icon className={`text-2xl text-slate-300 group-hover:text-white transition-colors duration-300 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]`} />
                      </div>
                      <div className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100" style={{ boxShadow: `0 0 40px 10px ${colorData.hex}` }}></div>
                    </div>

                    <div className={`w-full md:w-5/12 relative z-10 ${isEven ? 'md:text-left md:pl-24' : 'md:text-right md:pr-24'}`}>
                      <div className={`hidden md:block absolute top-5 h-[1px] w-12 bg-white/5 ${isEven ? 'left-0' : 'right-0'}`}></div>
                      <span className={`font-mono text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-800 group-hover:to-white transition-all duration-500`} style={{ background: `linear-gradient(to right, ${colorData.hex} 50%, white 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{item.year}</span>
                      <p className={`text-slate-500 text-xs uppercase tracking-[0.4em] mt-2 font-bold transition-colors`} style={{ color: colorData.hex }}>{item.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section ref={worksSectionRef} id="works" className="relative py-20 px-4 md:px-10 bg-[#050505] border-t border-white/5 overflow-hidden">
          <div
            ref={worksBgGradientRef}
            className="absolute inset-0 z-0 opacity-[0.10] mix-blend-screen"
            style={{
              background: `linear-gradient(90deg, #00e6e6 0%, #a855f7 25%, #ec4899 50%, #00e6e6 75%, #a855f7 100%)`,
              backgroundSize: '200% 100%',
              filter: 'blur(100px)',
            }}
          ></div>

          <div className="container mx-auto mb-20 text-center relative z-10">
            <h2 className="text-6xl md:text-9xl font-bold uppercase text-white/10 tracking-tighter">WORKS</h2>
            <span className="text-blue-500 font-mono text-xl block mt-[-20px] md:mt-[-40px] z-10 relative">MY PROJECTS</span>
          </div>

          <div className="container mx-auto flex flex-col gap-32 pb-20 relative z-10">
            {projects.map((item, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className={`project-row flex flex-col md:flex-row items-center gap-10 md:gap-20 ${isEven ? '' : 'md:flex-row-reverse'}`}>

                  <div
                    className="w-full md:w-1/2 relative group perspective-1000 cursor-pointer"
                    onMouseMove={handleTilt}
                    onMouseLeave={resetTilt}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="relative pt-[56.25%] overflow-hidden rounded-2xl border border-white/10 bg-[#050A1F] shadow-2xl transition-all duration-500" style={{ transform: "translateZ(20px)" }}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-full h-full">
                          <Image
                            src={item.img}
                            alt={item.title}
                            fill
                            className="object-cover absolute inset-0 drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`w-full md:w-1/2 flex flex-col justify-center ${isEven ? 'md:text-left' : 'md:text-right items-end'}`}>
                    <span className="text-blue-500 font-mono text-sm mb-4 tracking-widest">PROJECT 0{i + 1}</span>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight hover:text-cyan-400 transition-colors">{item.title}</h3>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-md">{item.desc}</p>

                    <div className="flex flex-wrap gap-3 mb-10">
                      <span className="px-4 py-1 border border-white/20 rounded-full text-sm text-slate-300">{item.tech}</span>
                    </div>

                    <div className="flex gap-4">
                      {item.links.map((link, idx) => (
                        <a key={idx} href={link.url} target="_blank" className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full text-white hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all group">
                          {link.type === 'github' ? <FaGithub /> : link.type === 'youtube' ? <FaYoutube /> : link.type === 'vercel' ? <FaExternalLinkAlt /> : <FaFigma />}
                          <span className="uppercase text-sm font-bold">{link.type}</span>
                        </a>
                      ))}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        <section ref={gallerySectionRef} id="gallery" className="h-screen bg-black overflow-hidden relative flex items-center border-t border-white/10">
          <div className="absolute bottom-0 left-0 w-full h-[10vh] z-50 pointer-events-none"
            style={{ background: 'linear-gradient(to top, #F0F0F0 0%, #000000 70%)' }}></div>

          <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 pointer-events-none select-none z-0">
            <h2 className="gallery-bg-text text-[20vw] font-bold text-white/[0.05] whitespace-nowrap leading-none tracking-tighter transition-all duration-300">
              VISUAL GALLERY — VISUAL GALLERY — VISUAL GALLERY
            </h2>
          </div>

          <div ref={galleryContainerRef} className="flex h-full w-[400vw] z-10">
            {galleryImages.map((photo, index) => (
              <div key={index} className="w-[100vw] h-full flex items-center justify-center p-0 md:p-20 relative border-r border-white/5">
                <div className="w-full max-w-4xl relative group overflow-hidden rounded-xl bg-slate-900/10 shadow-2xl">
                  <div className="relative pt-[66.6%]">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      style={{
                        transform: `translate(${galleryMousePos.x * 0.5}px, ${galleryMousePos.y * 0.5}px)`,
                        objectFit: 'contain',
                        filter: 'grayscale(100%)',
                        transition: 'transform 0.2s ease-out, filter 0.5s ease-out'
                      }}
                      className="object-contain absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-[1.05] will-change-transform group-hover:drop-shadow-[0_0_20px_rgba(0,230,230,0.6)]"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = `grayscale(0%) drop-shadow(0 0 20px #00e6e6)`;
                        gsap.to(e.currentTarget, { scale: 1.05, duration: 0.5, ease: "power2.out" });
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = `grayscale(100%)`;
                        gsap.to(e.currentTarget, { scale: 1, duration: 0.5, ease: "power2.out" });
                      }}
                    />
                  </div>
                  <div className="absolute bottom-10 left-10 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/50 p-4 rounded backdrop-blur-md border border-cyan-500/50">
                    <h3 className="text-4xl md:text-6xl font-bold text-white drop-shadow-md">{photo.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="min-h-screen relative flex flex-col items-center justify-center px-4 overflow-hidden bg-[#F0F0F0] text-slate-900">
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none">
            <div className="relative w-[85vw] h-[75vh] flex items-center justify-center">
              <h1 className="text-[12rem] font-black text-slate-500 opacity-10">CRETIVOX</h1>
            </div>
          </div>
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h2 className="text-7xl md:text-9xl font-bold text-slate-900 mb-8 tracking-tighter leading-none hover:scale-105 transition-transform duration-500 cursor-default">LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">WORK.</span></h2>
            <a href="mailto:tavencoeputra@gmail.com" className="inline-flex items-center gap-3 px-12 py-6 bg-[#020617] text-white rounded-full font-bold text-lg hover:scale-105 hover:bg-cyan-500 hover:text-black transition-all mb-16 shadow-2xl">
              <FaEnvelope /> KIRIM EMAIL
            </a>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              <a href="https://www.linkedin.com/in/aristo-coeputra-2b001b352/" className="group p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all"><FaLinkedin className="text-3xl text-slate-700 group-hover:text-[#0077b5]" /></a>
              <a href="https://github.com/Aristoabd" className="group p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all"><FaGithub className="text-3xl text-slate-700 group-hover:text-black" /></a>
              <a href="https://www.instagram.com/cina_biasa/" className="group p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all"><FaInstagram className="text-3xl text-slate-700 group-hover:text-[#E1306C]" /></a>
              <a href="http://www.tiktok.com/@coetalin" className="group p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all"><FaTiktok className="text-3xl text-slate-700 group-hover:text-black" /></a>
            </div>
          </div>
          <footer className="absolute bottom-6 text-xs text-slate-600 font-bold z-10">© 2025 ARISTO TALIN COEPUTRA. CRETIVOX INTERNSHIP.</footer>
        </section>

      </div>
    </div>
  );
}