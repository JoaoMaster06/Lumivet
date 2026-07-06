import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full bg-[#F9F7F2]">
      {/* Header */}
      <header className="flex items-center justify-between h-20 px-10">
        <div className="flex items-center gap-12">
          <Image
            src="/lumi.png"
            alt="Logo"
            width={70}
            height={70}
          />

          <nav className="flex gap-10 text-[#2D2D2D] text-[17px]">
            <a href="/">Serviços</a>
            <a href="#">Produtos</a>
            <a href="#">Contato</a>
          </nav>
        </div>

        <button className="bg-[#2F5753] text-white px-8 py-3 rounded-full font-medium">
          Agendar
        </button>
      </header>

      {/* Hero */}
      <main className="flex h-[calc(100vh-80px)]">
        {/* Lado esquerdo */}
        <section className="w-1/2 flex flex-col justify-center px-20">
          <span className="uppercase tracking-[5px] text-[#FF8E72] text-sm">
            Clínica Veterinária Dermatológica
          </span>

          <h1 className="mt-4 text-7xl font-black leading-none text-[#1D1D1D]">
            LONGEVIDADE
            <br />
            ATRAVÉS
            <br />
            <span className="text-[#2F5753]">
              DO AMOR
            </span>
          </h1>

          <p className="mt-8 text-gray-600 max-w-lg text-lg">
           A pele é um dos principais indicadores da saúde do seu pet. Nossa equipe está preparada para identificar alterações, tratar doenças dermatológicas e devolver o bem-estar ao seu melhor amigo.
          </p>

          <div className="flex gap-5 mt-10">
            <button className="bg-[#2F5753] text-white px-8 py-4 rounded-full font-semibold">
              Nossos Serviços
            </button>

            <button className="border-2 border-[#2F5753] text-[#2F5753] px-8 py-4 rounded-full font-semibold">
              Agendar Consulta
            </button>
          </div>
        </section>

        {/* Lado direito */}
        <section className="w-1/2 flex justify-end items-center pr-8">
          <div className="relative w-80 h-180 rounded-tl-[70px] rounded-br-[70px] overflow-hidden">
            <Image
              src="/dog.png"
              alt="Cachorro"
              fill
              className="object-cover"
            />
          </div>
        </section> 
      </main>
      <section className="w-full bg-[#F9F7F2] py-28">
  <div className="max-w-7xl mx-auto px-10">

    {/* Título */}
    <div className="mb-20">
      <p className="uppercase tracking-[6px] text-[#FF8E72] text-sm mb-4">
        Excelência Clínica
      </p>

      <h2 className="text-7xl font-black leading-none text-[#1B1B1B]">
       LUMIVET
      </h2>
    </div>

    {/* Conteúdo */}
    <div className="flex items-center justify-between gap-16">

      {/* Imagem */}
      <div className="w-1/2">
        <Image
          src="/vet.png"
          alt="Atendimento Veterinário"
          width={700}
          height={500}
          className="rounded-tl-[70px] rounded-br-[70px] object-cover"
        />
      </div>

      {/* Texto */}
      <div className="w-1/2">

        {/* Ícone */}
        <div className="w-14 h-14 rounded-full border border-[#FF8E72] flex items-center justify-center mb-8">
          <span className="text-3xl text-[#FF8E72]">
            🩺
          </span>
        </div>

        <h3 className="text-5xl font-black text-[#1D1D1D] mb-8">
         SOBRE A CLÍNICA
        </h3>

        <p className="text-gray-600 text-xl leading-9 mb-10">
         Na Lumivet, a saúde da pele do seu pet é a nossa prioridade. Somos uma clínica especializada em Dermatologia Veterinária, oferecendo diagnósticos precisos e tratamentos modernos para alergias, dermatites, infecções, queda de pelos e diversas doenças dermatológicas. Cuidamos de cada paciente com carinho, excelência e dedicação.
        </p>

        <button className="border-b-2 border-[#2F5753] text-[#2F5753] font-semibold hover:text-[#1e3936] transition">
          localizar →
        </button>

      </div>

    </div>

  </div>
</section>
 <section className="w-full bg-[#F9F7F2] py-28">
  <div className="max-w-7xl mx-auto px-10">
    <div className="flex items-center justify-between gap-16">

      {/* Imagem */}
      <div className="w-1/2">
        <Image
          src="/gabi.jpg"
          alt="Atendimento Veterinário"
          width={700}
          height={500}
          className="rounded-tl-[70px] rounded-br-[70px] object-cover"
        />
      </div>

      {/* Texto */}
      <div className="w-1/2">

        {/* Ícone */}
        <div className="w-14 h-14 rounded-full border border-[#FF8E72] flex items-center justify-center mb-8">
          <span className="text-3xl text-[#FF8E72]">
            🩺
          </span>
        </div>

        <h3 className="text-5xl font-black text-[#1D1D1D] mb-8">
        SOBRE A DRA. GABRIELA REZENDE
        </h3>

        <p className="text-gray-600 text-xl leading-9 mb-10">
        Olá, eu sou a Dra. Gabriela Rezende. Sou médica-veterinária e especialista em Dermatologia Veterinária. Criei a Lumivet com o propósito de oferecer um atendimento acolhedor, ético e personalizado, focado na saúde da pele e da pelagem de cães e gatos. Acredito que cada pet merece um cuidado individualizado e estou aqui para ajudar seu melhor amigo a viver com mais saúde, conforto e qualidade de vida.
        </p>

      </div>

    </div>

  </div>
</section>
    <footer className="bg-[#2F5753] text-white py-14 mt-20">
  <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-10">

    {/* Logo e descrição */}
    <div>
      <h2 className="text-3xl font-bold mb-4">Lumivet</h2>
      <p className="text-gray-200 leading-7">
        Clínica especializada em Dermatologia Veterinária,
        oferecendo atendimento humanizado, tecnologia e cuidado
        para garantir mais saúde e qualidade de vida ao seu pet.
      </p>
    </div>

    {/* Horários */}
    <div>
      <h3 className="text-2xl font-semibold mb-4">
        Horários
      </h3>

      <div className="space-y-3 text-gray-200">
        <p>Segunda a Sexta</p>
        <p>09:00 às 18:00</p>

        <p className="pt-3">Sábado</p>
        <p>Horário agendado</p>

        <p className="pt-3">Domingos e Feriados</p>
        <p>Fechado</p>
      </div>
    </div>

    {/* Contato */}
    <div>
      <h3 className="text-2xl font-semibold mb-4">
        Contato
      </h3>

      <div className="space-y-3 text-gray-200">
        <p>📍 Rua das Flores, 250</p>
        <p>Centro • Lavras - MG</p>

        <p>📞 (35) 99999-9999</p>

        <p>✉ contato@lumivet.com.br</p>

        <p>📷 @lumivet</p>
      </div>
    </div>

  </div>

  {/* Linha inferior */}
  <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-300 text-sm">
    © 2026 Lumivet Consultório Veterinário • Todos os direitos reservados.
  </div>
</footer>
    </div>
  );
}
