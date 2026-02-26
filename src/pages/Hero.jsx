// import React, { useState, useEffect } from 'react';
// // Import your local video asset
// import heroVideoLocal from '../assets/images/13cea7563b2c4814beae5b6ed5e6008e.HD-1080p-2.5Mbps-73993761.mp4';

// const Hero = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const slides = [
//     {
//       type: 'image',
//       url: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=1600", 
//       label: "MASTERPIECE SERIES"
//     },
//     {
//       type: 'image',
//       url: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1600", 
//       label: "TIMELESS ELEGANCE"
//     },
//     {
//       type: 'image',
//       // NEW: Highly reliable source for the 3rd image
//       url: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=1600", 
//       label: "UNRIVALED PRECISION"
//     },
//     {
//       type: 'video',
//       url: heroVideoLocal,
//       label: "THE BLADE CINEMATIC"
//     }
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
//     }, 7000); 
//     return () => clearInterval(timer);
//   }, [slides.length]);

//   return (
//     <section className="relative w-full h-[85vh] lg:h-[95vh] bg-[#0a0a0a] overflow-hidden font-sans">
      
//       {/* 1. BACKGROUND ENGINE */}
//       {slides.map((item, index) => (
//         <div 
//           key={index}
//           className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
//             currentSlide === index ? 'opacity-100 z-20' : 'opacity-0 z-10'
//           }`}
//         >
//           {item.type === 'image' ? (
//             <img 
//               src={item.url}
//               alt={item.label}
//               className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-linear ${
//                 currentSlide === index ? 'scale-110' : 'scale-100'
//               }`}
//             />
//           ) : (
//             <video 
//               autoPlay muted loop playsInline
//               className={`w-full h-full object-cover transition-transform duration-[7000ms] ${
//                 currentSlide === index ? 'scale-105' : 'scale-100'
//               }`}
//             >
//               <source src={item.url} type="video/mp4" />
//             </video>
//           )}
          
//           {/* Overlay for better text visibility */}
//           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-20" />
//         </div>
//       ))}

//       {/* 2. OVERLAY CONTENT */}
//       <div className="absolute inset-0 flex items-center px-6 lg:px-24 z-30 pointer-events-none">
//         <div className="max-w-4xl text-white space-y-8 pointer-events-auto">
//           <div className="flex items-center gap-4">
//              <div className="w-16 h-[1px] bg-white/40"></div>
//              <span className="text-[11px] tracking-[0.9em] font-bold uppercase text-gray-300">
//                {slides[currentSlide].label}
//              </span>
//           </div>
          
//           <h1 className="text-7xl lg:text-[10rem] font-serif tracking-tighter leading-[0.85]">
//             Blade <br />
//             <span className="font-black italic tracking-normal uppercase text-4xl lg:text-6xl block mt-6 text-white">
//               Dual Time
//             </span>
//           </h1>

//           <div className="flex flex-wrap gap-6 pt-10">
//             <button className="relative group overflow-hidden px-14 py-6 bg-white text-black text-[12px] font-black tracking-[0.4em] uppercase transition-all duration-500 hover:text-white border border-white">
//                 <span className="relative z-10">Shop Now</span>
//                 <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
//             </button>
//             <button className="relative group overflow-hidden px-14 py-6 bg-transparent text-white text-[12px] font-black tracking-[0.4em] uppercase border border-white/20 transition-all duration-500 hover:border-white">
//                 <span className="relative z-10">Details</span>
//                 <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 3. MINIMALIST NAV (Numbers Only) */}
//       <div className="absolute bottom-12 right-6 lg:right-24 flex items-center gap-12 z-40">
//         {slides.map((_, i) => (
//           <button 
//             key={i}
//             onClick={() => setCurrentSlide(i)}
//             className={`group relative text-[14px] font-bold tracking-tighter transition-all duration-500 pointer-events-auto ${
//               currentSlide === i ? 'text-white' : 'text-white/20 hover:text-white/50'
//             }`}
//           >
//             <span className={currentSlide === i ? 'scale-150 block' : 'block'}>0{i + 1}</span>
//             {currentSlide === i && (
//                 <div className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />
//             )}
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Hero;


import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import your local video asset
import heroVideoLocal from '../assets/images/13cea7563b2c4814beae5b6ed5e6008e.HD-1080p-2.5Mbps-73993761.mp4';

gsap.registerPlugin(ScrollTrigger);

// --- 1. CATEGORY SHOWCASE (GSAP JOIN-ON-SCROLL) ---
const CategoryShowcase = () => {
  const containerRef = useRef(null);
  const leftCard = useRef(null);
  const rightCard = useRef(null);
  const leftWatch = useRef(null);
  const rightWatch = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom", 
          end: "top top",    
          scrub: 1.5,        
        }
      });

      // Join logic: Cards slide in, watches meet in the middle
      tl.fromTo(leftCard.current, { x: '-20%' }, { x: '0%', ease: "power2.out" }, 0)
        .fromTo(rightCard.current, { x: '20%' }, { x: '0%', ease: "power2.out" }, 0)
        .fromTo(leftWatch.current, { x: '45%' }, { x: '0%', ease: "none" }, 0)
        .fromTo(rightWatch.current, { x: '-45%' }, { x: '0%', ease: "none" }, 0);
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full py-20 px-4 lg:px-20 bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row w-full h-[500px] lg:h-[650px] gap-4 max-w-[1500px] mx-auto">
        
        {/* LEFT CARD: WOMEN'S */}
        <div ref={leftCard} className="relative flex-1 bg-[#F5E6E0] overflow-hidden group">
          <div className="absolute inset-0 p-12 z-20 flex flex-col justify-center">
            <h2 className="text-5xl lg:text-7xl font-black text-[#8B5E3C] leading-[0.9] mb-6">
              WOMEN'S <br /> WATCHES
            </h2>
            <button className="w-fit px-10 py-4 bg-black text-white rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all border border-black">
              Explore Now
            </button>
          </div>
          <img 
            ref={leftWatch}
            src="https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Women's Watch"
            className="absolute top-0 right-0 h-full w-full object-cover object-right translate-x-[15%] drop-shadow-2xl"
          />
        </div>

        {/* RIGHT CARD: MEN'S */}
        <div ref={rightCard} className="relative flex-1 bg-[#E5E7EB] overflow-hidden group">
          <div className="absolute inset-0 p-12 z-20 flex flex-col justify-center items-end text-right">
            <h2 className="text-5xl lg:text-7xl font-black text-gray-800 leading-[0.9] mb-6">
              MEN'S <br /> WATCHES
            </h2>
            <button className="w-fit px-10 py-4 bg-black text-white rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all border border-black">
              Explore Now
            </button>
          </div>
          <img 
            ref={rightWatch}
            src="https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Men's Watch"
            className="absolute top-0 left-0 h-full w-full object-cover object-left -translate-x-[15%] drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

// --- 2. THE MAIN HOME PAGE ---
const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { type: 'image', url: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=1600", label: "MASTERPIECE SERIES" },
    { type: 'image', url: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1600", label: "TIMELESS ELEGANCE" },
    { type: 'image', url: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=1600", label: "UNRIVALED PRECISION" },
    { type: 'video', url: heroVideoLocal, label: "THE BLADE CINEMATIC" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
    }, 7000); 
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <main className="bg-black">
      {/* HERO SECTION */}
      <section className="relative w-full h-[85vh] lg:h-[95vh] bg-[#0a0a0a] overflow-hidden font-sans">
        {slides.map((item, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${currentSlide === index ? 'opacity-100 z-20' : 'opacity-0 z-10'}`}>
            {item.type === 'image' ? (
              <img src={item.url} alt={item.label} className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-linear ${currentSlide === index ? 'scale-110' : 'scale-100'}`} />
            ) : (
              <video autoPlay muted loop playsInline className={`w-full h-full object-cover transition-transform duration-[7000ms] ${currentSlide === index ? 'scale-105' : 'scale-100'}`}>
                <source src={item.url} type="video/mp4" />
              </video>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-20" />
          </div>
        ))}

        {/* HERO CONTENT */}
        <div className="absolute inset-0 flex items-center px-6 lg:px-24 z-30 pointer-events-none">
          <div className="max-w-4xl text-white space-y-8 pointer-events-auto">
            <div className="flex items-center gap-4">
              <div className="w-16 h-[1px] bg-white/40"></div>
              <span className="text-[11px] tracking-[0.9em] font-bold uppercase text-gray-300">{slides[currentSlide].label}</span>
            </div>
            <h1 className="text-7xl lg:text-[10rem] font-serif tracking-tighter leading-[0.85]">
              Blade <br />
              <span className="font-black italic tracking-normal uppercase text-4xl lg:text-6xl block mt-6 text-white">Dual Time</span>
            </h1>
            <div className="flex flex-wrap gap-6 pt-10">
              <button className="relative group overflow-hidden px-14 py-6 bg-white text-black text-[12px] font-black tracking-[0.4em] uppercase border border-white">
                <span className="relative z-10">Shop Now</span>
                <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>
            </div>
          </div>
        </div>

        {/* HERO NAV */}
        <div className="absolute bottom-12 right-6 lg:right-24 flex items-center gap-12 z-40">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrentSlide(i)} className={`group relative text-[14px] font-bold tracking-tighter transition-all duration-500 ${currentSlide === i ? 'text-white' : 'text-white/20'}`}>
              <span className={currentSlide === i ? 'scale-150 block' : 'block'}>0{i + 1}</span>
              {currentSlide === i && <div className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />}
            </button>
          ))}
        </div>
      </section>

      {/* JOIN-ON-SCROLL SECTION */}
      <CategoryShowcase />

      {/* FOOTER SPACE */}
      <div className="h-[20vh] bg-black" />
    </main>
  );
};

export default Home;