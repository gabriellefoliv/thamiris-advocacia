"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export function HeroSection() {
  const svgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!svgRef.current) return;
      const scrollY = window.scrollY;
      // Ajustado para o parallax começar "mais cedo" e ser mais sutil
      svgRef.current.style.transform = `translateY(${scrollY * 0.15}px)`; 
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    /* Reduzido de 90vh para 75vh no mobile e 85vh no desktop para "subir" o conteúdo debaixo */
    <div className="relative w-full min-h-[75vh] md:min-h-[85vh] bg-black text-white overflow-hidden">
      {/* Vídeo de fundo */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/video-hero.mp4" type="video/mp4" />
        Seu navegador não suporta vídeos em HTML5.
      </video>

      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* SVG: Ajustado com bottom-0 e object-bottom para garantir que ele fique na base do banner */}
      <Image
        ref={svgRef}
        src="/wavy.svg"
        alt="Curva dourada"
        fill
        priority
        className="absolute bottom-0 left-0 w-full h-full object-cover object-bottom z-20 pointer-events-none transition-transform duration-300 ease-out"
      />

      {/* Conteúdo principal: padding-bottom (pb) adicionado para dar respiro à curva */}
      <div className="relative z-30 flex flex-col md:flex-row items-center justify-center min-h-[75vh] md:min-h-[85vh] text-center px-6 gap-6 md:gap-12 max-w-7xl mx-auto pt-4 md:pt-0 pb-12 md:pb-20">
        
        {/* Logo: Reduzi um pouco a margem negativa para não colar no topo */}
        <div className="max-w-[160px] sm:max-w-xs md:max-w-sm lg:max-w-md flex-shrink-0 -mt-6 md:mt-0 transition-all duration-500">
          <Image
            src="/thamiris-adv-logo.png"
            alt="Logo Thamiris Advocacia"
            width={500}
            height={500}
            className="h-auto object-contain mx-auto drop-shadow-2xl"
            priority
          />
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-xl">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold drop-shadow-xl leading-tight">
            Escritório de Advocacia Digital
          </h1>
          
          <p className="mt-3 text-sm sm:text-lg md:text-xl max-w-prose opacity-90">
            Atendimento especializado, <span className="text-[#FFD700] font-medium">100% online</span>.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full sm:justify-start justify-center items-center">
            <Link
              href="/contato"
              className="bg-[#FFD700] text-black font-bold px-8 py-3 rounded-xl text-center hover:bg-[#EFBF04] transition-all hover:scale-105 active:scale-95 w-full sm:w-auto shadow-lg"
            >
              Agendar Consulta
            </Link>
            
            <Link
              href="https://wa.me/message/V72SURNAJ3EKD1"
              target="_blank"
              className="border border-white/50 backdrop-blur-sm text-white px-8 py-3 rounded-xl text-center hover:bg-white hover:text-black transition-all w-full sm:w-auto"
            >
              Fale conosco
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef } from "react";

// export function HeroSection() {
//   const svgRef = useRef<HTMLImageElement>(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (!svgRef.current) return;
//       const scrollY = window.scrollY;
//       svgRef.current.style.transform = `translateY(${scrollY * 0.2}px)`; // Parallax suave
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="relative w-full min-h-[90vh] md:min-h-screen bg-black text-white overflow-hidden">
//       {/* Vídeo de fundo */}
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         className="absolute inset-0 w-full h-full object-cover z-0"
//       >
//         <source src="/video-hero.mp4" type="video/mp4" />
//         Seu navegador não suporta vídeos em HTML5.
//       </video>

//       <div className="absolute inset-0 bg-black/60 z-10" />

//       <Image
//         ref={svgRef}
//         src="/wavy.svg"
//         alt="Curva dourada"
//         fill
//         priority
//         className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none transition-transform duration-300 ease-linear"
//       />

//       {/* Conteúdo principal */}
//       <div className="relative z-30 flex flex-col md:flex-row items-center justify-center min-h-[90vh] text-center px-6 gap-6 md:gap-12 max-w-7xl mx-auto pt-8 md:pt-0">
        
//         <div className="max-w-[180px] sm:max-w-xs md:max-w-sm lg:max-w-md flex-shrink-0 -mt-12 md:mt-0 transition-all duration-500">
//           <Image
//             src="/thamiris-adv-logo.png"
//             alt="Logo Thamiris Advocacia"
//             width={500}
//             height={500}
//             className="h-auto object-contain mx-auto drop-shadow-2xl"
//             priority
//           />
//         </div>

//         <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-xl">
//           <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold drop-shadow-xl leading-tight">
//             Escritório de Advocacia Digital
//           </h1>
          
//           <p className="mt-3 text-sm sm:text-lg md:text-xl max-w-prose opacity-90">
//             Atendimento jurídico especializado em previdenciário, <span className="text-[#FFD700] font-medium">100% online</span>.
//           </p>

//           <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:justify-start justify-center items-center">
//             <Link
//               href="/contato"
//               className="bg-[#FFD700] text-black font-bold px-8 py-3 rounded-xl text-center hover:bg-[#EFBF04] transition-all hover:scale-105 active:scale-95 w-full sm:w-auto shadow-lg"
//             >
//               Agendar Consulta
//             </Link>
            
//             <Link
//               href="https://wa.me/message/V72SURNAJ3EKD1"
//               target="_blank"
//               className="border border-white/50 backdrop-blur-sm text-white px-8 py-3 rounded-xl text-center hover:bg-white hover:text-black transition-all w-full sm:w-auto"
//             >
//               Fale conosco
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
