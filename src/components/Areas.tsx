import { Baby, Stethoscope, Activity, HeartHandshake, Landmark } from "lucide-react";

const items = [
  {
    icon: <Baby className="w-8 h-8 text-[#FFD700]" />,
    title: "Salário-Maternidade",
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-[#FFD700]" />,
    title: "Auxílio-Doença",
  },
  {
    icon: <Activity className="w-8 h-8 text-[#FFD700]" />,
    title: "Aposentadoria por Invalidez",
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-[#FFD700]" />,
    title: "Pensão por Morte",
  },
  {
    icon: <Landmark className="w-8 h-8 text-[#FFD700]" />,
    title: "BPC - LOAS",
  },
];

export function Areas() {
  return (
    <section className="relative bg-[#fdf8e6] text-[#1a1a1a] py-28 px-6 my-16">
      
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-[calc(100%+1.3px)] h-[70px] fill-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h2 className="text-4xl font-light mb-16 tracking-tight">
          Nossas Áreas de <span className="font-bold border-b-4 border-[#d4af37]">Atuação</span>
        </h2>
        
        <div className="flex flex-wrap justify-center gap-10">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className="group flex flex-col items-center bg-white rounded-xl shadow-sm p-8 
                         w-full md:w-[calc(33.333%-2.5rem)] min-w-[300px]
                         transition-all duration-500 ease-out border border-transparent
                         hover:bg-[#1a1a1a] hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="transition-colors duration-500 text-[#d4af37] group-hover:text-[#fdf8e6]">
                {item.icon}
              </div>
              
              <h3 className="text-xl font-medium mt-6 transition-colors duration-500 group-hover:text-white">
                {item.title}
              </h3>
              
              <div className="w-0 h-[2px] bg-[#d4af37] mt-4 transition-all duration-500 group-hover:w-12"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg className="relative block w-[calc(100%+1.3px)] h-[70px] fill-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}