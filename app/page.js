"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full bg-[#F9F7F2]">
      {/* Header */}
      <header className="flex items-center justify-between h-16 md:h-20 px-4 md:px-10 bg-[#F9F7F2] sticky top-0 z-50">
        <div className="flex items-center gap-4 md:gap-12">
          <Image
            src="/lumi.png"
            alt="Logo"
            width={50}
            height={50}
            className="w-12 h-12 md:w-[70px] md:h-[70px]"
          />

          {/* Nav Desktop */}
          <nav className="hidden md:flex gap-6 lg:gap-10 text-[#2D2D2D] text-sm lg:text-[17px]">
            <a href="#servicos" className="hover:text-[#FF8E72] transition">
              Serviços
            </a>
            <a href="#produtos" className="hover:text-[#FF8E72] transition">
              Produtos
            </a>
            <a href="#contato" className="hover:text-[#FF8E72] transition">
              Contato
            </a>
          </nav>
        </div>

        {/* Desktop Button */}
        <button className="hidden md:block bg-[#2F5753] text-white px-6 lg:px-8 py-2 lg:py-3 rounded-full font-medium text-sm lg:text-base hover:bg-[#1e3936] transition">
          Agendar
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className={`w-6 h-0.5 bg-[#2D2D2D] transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-6 h-0.5 bg-[#2D2D2D] transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-[#2D2D2D] transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-b border-gray-200 p-4 space-y-3">
          <a href="#servicos" className="block text-[#2D2D2D] hover:text-[#FF8E72] transition py-2">
            Serviços
          </a>
          <a href="#produtos" className="block text-[#2D2D2D] hover:text-[#FF8E72] transition py-2">
            Produtos
          </a>
          <a href="#contato" className="block text-[#2D2D2D] hover:text-[#FF8E72] transition py-2">
            Contato
          </a>
          <button className="w-full bg-[#2F5753] text-white px-6 py-3 rounded-full font-medium text-sm hover:bg-[#1e3936] transition">
            Agendar
          </button>
        </nav>
      )}

      {/* Hero */}
      <main className="flex flex-col lg:flex-row h-auto lg:h-[calc(100vh-80px)] gap-8 lg:gap-0">
        {/* Lado esquerdo */}
        <section className="w-full lg:w-1/2 flex flex-col justify-center px-4 md:px-10 lg:px-20 py-12 lg:py-0">
          <span className="uppercase tracking-[3px] md:tracking-[5px] text-[#FF8E72] text-xs md:text-sm">
            Clínica Veterinária Dermatológica
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl lg:text-7xl font-black leading-tight lg:leading-none text-[#1D1D1D]">
            LONGEVIDADE
            <br />
            ATRAVÉS
            <br />
            <span className="text-[#2F5753]">
              DO AMOR
            </span>
          </h1>

          <p className="mt-6 md:mt-8 text-gray-600 max-w-lg text-sm md:text-base lg:text-lg leading-relaxed">
            A pele é um dos principais indicadores da saúde do seu pet. Nossa equipe está preparada para identificar alterações, tratar doenças dermatológicas e devolver o bem-estar ao seu melhor amigo.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-5 mt-8 md:mt-10">
            <button className="bg-[#2F5753] text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-sm md:text-base hover:bg-[#1e3936] transition">
              Nossos Serviços
            </button>

            <button className="border-2 border-[#2F5753] text-[#2F5753] px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-sm md:text-base hover:bg-[#2F5753] hover:text-white transition">
              Agendar Consulta
            </button>
          </div>
        </section>

        {/* Lado direito */}
        <section className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center px-4 md:px-8 lg:pr-8 py-8 lg:py-0">
          <div className="relative w-64 h-80 md:w-80 md:h-96 lg:w-80 lg:h-[450px] rounded-tl-[40px] md:rounded-tl-[70px] rounded-br-[40px] md:rounded-br-[70px] overflow-hidden flex-shrink-0">
            <Image
              src="/dog.png"
              alt="Cachorro"
              fill
              className="object-cover"
            />
          </div>
        </section>
      </main>

      {/* Seção Sobre - Lumivet */}
      <section id="servicos" className="w-full bg-[#F9F7F2] py-12 md:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          {/* Título */}
          <div className="mb-12 md:mb-20">
            <p className="uppercase tracking-[3px] md:tracking-[6px] text-[#FF8E72] text-xs md:text-sm mb-2 md:mb-4">
              Excelência Clínica
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight lg:leading-none text-[#1B1B1B]">
              LUMIVET
            </h2>
          </div>

          {/* Conteúdo */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
            {/* Imagem */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-sm md:max-w-md lg:max-w-none h-64 md:h-80 lg:h-96">
                <Image
                  src="/vet.png"
                  alt="Atendimento Veterinário"
                  fill
                  className="rounded-tl-[40px] md:rounded-tl-[70px] rounded-br-[40px] md:rounded-br-[70px] object-cover"
                />
              </div>
            </div>

            {/* Texto */}
            <div className="w-full lg:w-1/2">
              {/* Ícone */}
              <div className="w-12 md:w-14 h-12 md:h-14 rounded-full border border-[#FF8E72] flex items-center justify-center mb-6 md:mb-8">
                <span className="text-2xl md:text-3xl">
                  🩺
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#1D1D1D] mb-6 md:mb-8">
                SOBRE A CLÍNICA
              </h3>

              <p className="text-gray-600 text-sm md:text-base lg:text-xl leading-relaxed md:leading-8 lg:leading-9 mb-8 md:mb-10">
                Na Lumivet, a saúde da pele do seu pet é a nossa prioridade. Somos uma clínica especializada em Dermatologia Veterinária, oferecendo diagnósticos precisos e tratamentos modernos para alergias, dermatites, infecções, queda de pelos e diversas doenças dermatológicas. Cuidamos de cada paciente com carinho, excelência e dedicação.
              </p>

              <button className="border-b-2 border-[#2F5753] text-[#2F5753] font-semibold text-sm md:text-base hover:text-[#1e3936] transition">
                localizar →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Sobre - Dra. Gabriela */}
      <section id="produtos" className="w-full bg-[#F9F7F2] py-12 md:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
            {/* Imagem */}
            <div className="w-full lg:w-1/2 flex justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-sm md:max-w-md lg:max-w-none h-64 md:h-80 lg:h-96">
                <Image
                  src="/gabi.jpg"
                  alt="Dra. Gabriela Rezende"
                  fill
                  className="rounded-tl-[40px] md:rounded-tl-[70px] rounded-br-[40px] md:rounded-br-[70px] object-cover"
                />
              </div>
            </div>

            {/* Texto */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              {/* Ícone */}
              <div className="w-12 md:w-14 h-12 md:h-14 rounded-full border border-[#FF8E72] flex items-center justify-center mb-6 md:mb-8">
                <span className="text-2xl md:text-3xl">
                  🩺
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#1D1D1D] mb-6 md:mb-8">
                SOBRE A DRA.
                <br className="hidden md:block" />
                GABRIELA REZENDE
              </h3>

              <p className="text-gray-600 text-sm md:text-base lg:text-xl leading-relaxed md:leading-8 lg:leading-9 mb-8 md:mb-10">
                Olá, eu sou a Dra. Gabriela Rezende. Sou médica-veterinária e especialista em Dermatologia Veterinária. Criei a Lumivet com o propósito de oferecer um atendimento acolhedor, ético e personalizado, focado na saúde da pele e da pelagem de cães e gatos. Acredito que cada pet merece um cuidado individualizado e estou aqui para ajudar seu melhor amigo a viver com mais saúde, conforto e qualidade de vida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-[#2F5753] text-white py-12 md:py-14 mt-12 md:mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Logo e descrição */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Lumivet</h2>
            <p className="text-gray-200 text-sm md:text-base leading-6 md:leading-7">
              Clínica especializada em Dermatologia Veterinária,
              oferecendo atendimento humanizado, tecnologia e cuidado
              para garantir mais saúde e qualidade de vida ao seu pet.
            </p>
          </div>

          {/* Horários */}
          <div>
            <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">
              Horários
            </h3>

            <div className="space-y-2 md:space-y-3 text-gray-200 text-sm md:text-base">
              <p>Segunda a Sexta</p>
              <p>09:00 às 18:00</p>

              <p className="pt-2 md:pt-3">Sábado</p>
              <p>Horário agendado</p>

              <p className="pt-2 md:pt-3">Domingos e Feriados</p>
              <p>Fechado</p>
            </div>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">
              Contato
            </h3>

            <div className="space-y-2 md:space-y-3 text-gray-200 text-sm md:text-base">
              <p>📍 Rua das Flores, 250</p>
              <p>Centro • Lavras - MG</p>

              <p>📞 (35) 99999-9999</p>

              <p>✉ contato@lumivet.com.br</p>

              <p>📷 @lumivet</p>
            </div>
          </div>
        </div>

        {/* Linha inferior */}
        <div className="border-t border-white/20 mt-8 md:mt-10 pt-6 text-center text-gray-300 text-xs md:text-sm">
          © 2026 Lumivet Consultório Veterinário • Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
