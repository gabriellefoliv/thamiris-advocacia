import Image from "next/image";

export function AboutSection() {
  return (
    <section className="bg-[#f9f9f9] text-black py-20 px-6 mt-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Texto */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-semibold mb-6 text-[#EFBF04]">
            Quem somos
          </h2>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            Somos um escritório especializado em Direito Previdenciário, atuando desde 2023 na defesa dos direitos dos segurados e dependentes do INSS.
          </p>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg mt-4">
            Nossa atuação é focada nos benefícios de pensão por morte, auxílio por incapacidade temporária e permanente, auxílio-acidente e salário-maternidade, 
            oferecendo atendimento técnico, estratégico e humanizado, tanto na esfera administrativa quanto judicial.
          </p>
        </div>

        {/* Imagem */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Image
            src="/ThamiAdvocacia.jpeg"
            alt="Advogada digital"
            width={320}
            height={400}
            className="rounded-xl shadow-lg object-cover max-w-full h-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
}
