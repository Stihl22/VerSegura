import { useState, useEffect, useRef } from 'react'
import { Menu, X, ArrowRight, ChevronDown, Download, Monitor, Smartphone, ExternalLink, Mail, MapPin, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'

// Custom brand icons because they are removed in newer lucide-react versions
const Github = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const Linkedin = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const projects = [
  {
    id: 1,
    title: "Consultor Financeiro AI",
    description: "Sistema FullStack de análise bancária. Importação de CSV, categorização automática de despesas com Inteligência Artificial e relatórios em PDF com Audit Log (Compliance GDPR/PCI-DSS). Segurança com cifra AES-256 e 2FA.",
    tags: ["React", "Node.js", "AI/NLP", "Cyber"],
    icon: "monitor",
    codeUrl: "https://github.com/Stihl22",
    liveUrl: "https://github.com/Stihl22"
  },
  {
    id: 2,
    title: "Ticketing & Merch (Liga PT)",
    description: "Plataforma híbrida de E-commerce e Bilheteira para a Liga Portuguesa. Inclui um BackOffice robusto para controlo simultâneo de inventário físico (camisolas) e emissão de ingressos digitais.",
    tags: ["React", "Node.js", "E-commerce", "ERP Ready"],
    icon: "monitor",
    codeUrl: "https://github.com/Stihl22",
    liveUrl: "https://github.com/Stihl22"
  },
  {
    id: 3,
    title: "GoEverywhere Delivery",
    description: "Sistema de entregas sustentável. Integração inovadora com IA (LLMs) para conversão automática de ementas em PDF para dados, e mapeamento de rotas reais utilizando a API do Mapbox.",
    tags: ["Vue.js", "Strapi", "LLM", "Mapbox"],
    icon: "phone",
    codeUrl: "https://github.com/Stihl22",
    liveUrl: "https://github.com/Stihl22"
  },
  {
    id: 4,
    title: "App TSI - Backoffice",
    description: "Desenvolvimento das fundações arquitetónicas e do Backoffice para a aplicação mobile TSI (Work in Progress). Foco na gestão de utilizadores, permissões de dados e construção de APIs seguras.",
    tags: ["Em Desenvolvimento", "Backend", "API"],
    icon: "phone",
    codeUrl: "https://github.com/Stihl22",
    liveUrl: "https://github.com/Stihl22"
  }
]

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const form = useRef()
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setIsSending(true)

    emailjs.sendForm(
      'service_itxnmqq',
      'template_rhjbllq',
      form.current,
      'k3gp-U24QDPfgoQQ8'
    )
    .then((result) => {
      console.log('Mensagem enviada!', result.text)
      setIsSent(true)
      setIsSending(false)
      form.current.reset()

      setTimeout(() => setIsSent(false), 5000)
    }, (error) => {
      console.log('Erro ao enviar...', error.text)
      setIsSending(false)
      alert('Ups! Ocorreu um erro ao enviar a mensagem. Tenta novamente mais tarde.')
    })
  }

  // Track scrolling to toggle navbar transparency/shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen text-zinc-100 font-sans selection:bg-zinc-800 selection:text-zinc-100">

      {/* Visual background grids and ambient lights (Vibe: Linear / Tech Elegant) */}
      <div className="absolute inset-0 -z-50 overflow-hidden pointer-events-none">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>

        {/* Glowing orbs */}
        <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] h-[600px] w-[1000px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0,transparent_60%)] blur-3xl"></div>
        <div className="absolute top-[20%] left-[10%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.04)_0,transparent_60%)] blur-3xl"></div>
      </div>

      {/* Header / Sticky Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
          ? 'backdrop-blur-md bg-zinc-950/80 border-zinc-900/80 py-4'
          : 'bg-transparent border-transparent py-6'
          }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-1.5 text-lg font-bold tracking-tight text-zinc-100 hover:text-white transition-colors duration-300">
            <span>gonçalo</span>
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 group-hover:scale-125 transition-transform duration-300"></span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200">Sobre</a>
            <a href="#projetos" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200">Projetos</a>
            <a href="#contactos" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200">Contactos</a>
            <span className="h-4 w-px bg-zinc-800"></span>
            {/* Quick Link/Call-out icon buttons */}
            <div className="flex items-center gap-4">
              <a href="https://github.com/Stihl22" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-100 transition-colors duration-200">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/gon%C3%A7alo-silva-3b1b1b334" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-100 transition-colors duration-200">
                <Linkedin size={18} />
              </a>
            </div>
          </nav>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 -mr-2 text-zinc-400 hover:text-zinc-100 focus:outline-none transition-colors duration-200"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-zinc-950/95 border-b border-zinc-900 backdrop-blur-lg animate-fade-in">
            <nav className="flex flex-col px-6 py-8 gap-6">
              <a
                href="#sobre"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
              >
                Sobre
              </a>
              <a
                href="#projetos"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
              >
                Projetos
              </a>
              <a
                href="#contactos"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
              >
                Contactos
              </a>
              <hr className="border-zinc-900" />
              <div className="flex items-center gap-6 pt-2">
                <a href="https://github.com/Stihl22" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100">
                  <Github size={18} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/gon%C3%A7alo-silva-3b1b1b334" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100">
                  <Linkedin size={18} /> LinkedIn
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="relative">
        <section
          id="hero"
          className="min-h-screen flex flex-col items-center justify-center px-6 relative"
        >
          <div className="max-w-3xl text-center flex flex-col items-center gap-6 mt-16 md:mt-0">
            {/* Pill Tag Greeting */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full tracking-wider uppercase select-none animate-fade-in">
              Olá, o meu nome é
            </div>

            {/* Headline (Custom Name) */}
            <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight text-zinc-100 leading-none">
              Gonçalo Silva
            </h1>

            {/* Subtitle */}
            <h2 className="text-xl md:text-3xl font-medium tracking-tight text-zinc-300 mt-2">
              Software Developer &amp; Tech Innovator
            </h2>

            {/* Description (max 3 lines) */}
            <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed mt-2 font-normal">
              Especializado em desenvolvimento full-stack, inteligência artificial e cibersegurança. Construo soluções digitais seguras, escaláveis e focadas na experiência do utilizador.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 w-full sm:w-auto">
              <a
                href="#projetos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-100 text-zinc-950 px-8 py-3.5 rounded-full font-medium hover:bg-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-white/5 group"
              >
                <span>Ver Projetos</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="#contactos"
                className="w-full sm:w-auto inline-flex items-center justify-center border border-zinc-800 text-zinc-300 px-8 py-3.5 rounded-full font-medium hover:bg-zinc-900/40 hover:text-white hover:border-zinc-700 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Entrar em Contacto
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors duration-300 cursor-pointer">
            <span className="text-xs uppercase tracking-widest font-medium">Scroll para explorar</span>
            <ChevronDown size={18} className="animate-bounce" />
          </div>
        </section>

        {/* About & Skills Section */}
        <section id="sobre" className="py-24 bg-zinc-900/30 border-y border-zinc-900/40 px-6 relative w-full flex items-center justify-center">
          <div className="max-w-5xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

              {/* About Me (Left Column) */}
              <div className="lg:col-span-7 flex flex-col gap-6 text-left">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Sobre Mim</span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
                    Criando soluções tecnológicas de alto impacto
                  </h2>
                </div>

                <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-normal">
                  Com uma forte paixão por resolver problemas complexos e desenhar arquiteturas eficientes, dedico-me a construir aplicações full-stack robustas e seguras. Acredito que o desenvolvimento de software de excelência vai além da codificação pura — trata-se de arquitetar soluções elegantes, resilientes e escaláveis que geram valor real para o utilizador.
                </p>

                <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-normal">
                  Atualmente, o meu foco reside em explorar a interseção da inteligência artificial com o desenvolvimento de software modernos e em aplicar práticas de cibersegurança avançadas, promovendo um ciclo de desenvolvimento seguro desde a conceção do código.
                </p>

                <div className="pt-4 flex flex-wrap gap-4">
                  <a
                    href="/cv-goncalo-silva.pdf"
                    download="cv-goncalo-silva.pdf"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-6 py-3 rounded-full hover:bg-zinc-900/60 transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-black/10 group"
                  >
                    <span>CV Profissional</span>
                    <Download size={16} className="text-zinc-400 group-hover:text-zinc-100 transition-colors duration-200" />
                  </a>
                  <a
                    href="/cv-goncalo-silva.pdf"
                    download="cv-goncalo-silva.pdf"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-6 py-3 rounded-full hover:bg-zinc-900/60 transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-black/10 group"
                  >
                    <span>CV Projetos & Tech</span>
                    <Download size={16} className="text-zinc-400 group-hover:text-zinc-100 transition-colors duration-200" />
                  </a>
                </div>
              </div>


              {/* Skills (Right Column) */}
              <div className="lg:col-span-5 flex flex-col gap-6 text-left w-full">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Competências</span>
                  <h2 className="text-3xl font-bold tracking-tight text-zinc-100">
                    Tech Stack
                  </h2>
                </div>

                {/* Bento card box for Skills */}
                <div className="p-6 md:p-8 bg-zinc-900/40 border border-zinc-900 rounded-3xl backdrop-blur-sm space-y-6 shadow-xl shadow-black/5">
                  {/* Category: Frontend */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Frontend</h3>
                    <div className="flex flex-wrap gap-2.5">
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        React
                      </span>
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        Vue
                      </span>
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        Tailwind CSS
                      </span>
                    </div>
                  </div>

                  {/* Category: Backend */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Backend</h3>
                    <div className="flex flex-wrap gap-2.5">
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        Node.js
                      </span>
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        Python
                      </span>
                    </div>
                  </div>

                  {/* Category: Database & Tools */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Database &amp; Tools</h3>
                    <div className="flex flex-wrap gap-2.5">
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        SQL
                      </span>
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        Strapi
                      </span>
                      <span className="px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-300 bg-zinc-950/80 border border-zinc-900 rounded-full hover:border-zinc-800 hover:text-zinc-100 transition-colors duration-200 select-none">
                        Git
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section >

        {/* Projects Section */}
        < section id="projetos" className="py-24 bg-zinc-950 px-6 border-t border-zinc-900/40 relative flex items-center justify-center" >
          <div className="max-w-5xl mx-auto w-full">

            {/* Section Title */}
            <div className="flex flex-col gap-2 text-left mb-16">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Portefólio</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
                Projetos em Destaque
              </h2>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group flex flex-col justify-between bg-zinc-900/20 hover:bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/20"
                >
                  <div>
                    {/* Image Placeholder */}
                    <div className="aspect-video w-full rounded-2xl bg-zinc-800/50 border border-zinc-900/60 flex items-center justify-center relative overflow-hidden mb-6 group-hover:border-zinc-800 transition-colors duration-300">
                      {/* Subtly glowing backgradient */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      {project.icon === 'monitor' ? (
                        <Monitor className="text-zinc-500 group-hover:text-indigo-400 group-hover:scale-110 transition-all duration-300" size={32} />
                      ) : (
                        <Smartphone className="text-zinc-500 group-hover:text-indigo-400 group-hover:scale-110 transition-all duration-300" size={32} />
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-zinc-100 mb-3 text-left group-hover:text-white transition-colors duration-200">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed text-left mb-6 font-normal">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs font-medium bg-zinc-800/50 text-zinc-300 rounded-full select-none"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <hr className="border-zinc-900/60 mb-4" />

                    {/* Links */}
                    <div className="flex items-center gap-6 text-sm font-medium">
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                      >
                        <Github size={16} />
                        <span>Código</span>
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section >

        {/* Contacts Section */}
        < section id="contactos" className="py-24 bg-zinc-950 px-6 border-t border-zinc-900/40 relative flex items-center justify-center" >
          <div className="max-w-5xl mx-auto w-full">

            {/* Section Title */}
            <div className="flex flex-col gap-2 text-left mb-16">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Contacto</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
                Entrar em Contacto
              </h2>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">

              {/* Left Column (Let's Talk) */}
              <div className="flex flex-col gap-6 text-left">
                <h3 className="text-2xl font-bold text-zinc-100">Vamos conversar</h3>
                <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-normal">
                  Atualmente estou aberto a novas oportunidades. Se tens um projeto em mente ou apenas queres dizer olá, envia-me uma mensagem!
                </p>

                <div className="flex flex-col gap-6 mt-6">
                  {/* Mail Link */}
                  <a
                    href="mailto:goncsilva22@gmail.com"
                    className="group flex items-center gap-4 text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                  >
                    <div className="h-12 w-12 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-center group-hover:border-zinc-700 transition-colors duration-200">
                      <Mail size={20} className="text-zinc-400 group-hover:text-indigo-400 transition-colors duration-200" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">E-mail</span>
                      <span className="text-base font-medium">goncsilva22@gmail.com</span>
                    </div>
                  </a>

                  {/* Location Info */}
                  <div className="group flex items-center gap-4 text-zinc-400">
                    <div className="h-12 w-12 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-center">
                      <MapPin size={20} className="text-zinc-400" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Localização</span>
                      <span className="text-base font-medium text-zinc-300">Braga, Portugal</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (Contact Form) */}
              <div className="w-full">
                <form
                  ref={form}
                  onSubmit={sendEmail}
                  className="space-y-6 bg-zinc-900/10 border border-zinc-900 rounded-3xl p-6 md:p-8 backdrop-blur-sm shadow-xl shadow-black/5"
                >
                  <div className="flex flex-col gap-2 text-left">
                    <label htmlFor="user_name" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Nome
                    </label>
                    <input
                      type="text"
                      id="user_name"
                      name="user_name"
                      placeholder="O teu nome"
                      className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-4 py-3.5 text-zinc-100 placeholder-zinc-650 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 outline-none transition-all duration-200"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label htmlFor="user_email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      E-mail
                    </label>
                    <input
                      type="email"
                      id="user_email"
                      name="user_email"
                      placeholder="o-teu@email.com"
                      className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-4 py-3.5 text-zinc-100 placeholder-zinc-650 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 outline-none transition-all duration-200"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label htmlFor="message" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      placeholder="Escreve a tua mensagem aqui..."
                      className="w-full bg-zinc-900/30 border border-zinc-800 rounded-2xl px-4 py-3.5 text-zinc-100 placeholder-zinc-650 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 outline-none transition-all duration-200 resize-none"
                      required
                    ></textarea>
                  </div>

                  <div className="pt-2 text-left">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-100 text-zinc-950 px-8 py-3.5 rounded-full font-semibold hover:bg-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-white/5 group disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                    >
                      <span>{isSending ? 'A enviar...' : isSent ? 'Mensagem Enviada!' : 'Enviar Mensagem'}</span>
                      <Send size={16} className={isSent ? "text-green-600" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"} />
                    </button>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </section >
      </main >

      {/* Footer */}
      < footer className="border-t border-zinc-900/50 py-10 bg-zinc-950/50" >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs md:text-sm text-zinc-500 text-center md:text-left w-full">
            &copy; {new Date().getFullYear()} Gonçalo Silva. Construído com React &amp; Tailwind CSS.
          </p>
        </div>
      </footer >
    </div >
  )
}

export default App
