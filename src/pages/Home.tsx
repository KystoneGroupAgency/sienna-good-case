import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header';
import heroBg from '../assets/background-hero.jpg';
import joaoPedroImg from '../assets/joao-pedro.png';
import clariceImg from '../assets/clarice.png';
import alessandroImg from '../assets/alessandro.png';
import sobreImg1 from '../assets/Frame 24.png';
import sobreImg2 from '../assets/Frame 25.png';

type Theme = 'light' | 'dark';

type Service = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const services: Service[] = [
  {
    title: 'Advogado de Família',
    description:
      'Questões familiares envolvem os momentos mais delicados da vida. Nossa equipe oferece apoio jurídico sensível e estratégico em divórcios, guarda de filhos, pensão alimentícia, partilha de bens e união estável. Trabalhamos para proteger seus direitos e os interesses de quem você ama, buscando sempre soluções que priorizem o diálogo quando possível, mas com firmeza quando necessário. Você não precisa enfrentar esse momento sozinho — estamos aqui para transformar conflitos em recomeços.',
    icon: (
      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M8 6.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0Zm13 0a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0ZM9 11a3 3 0 0 0-6 0v2.75A2.25 2.25 0 0 0 5.25 16h1A2.25 2.25 0 0 0 8.5 13.75V11H9Zm12 0a3 3 0 0 0-6 0v2.75A2.25 2.25 0 0 0 17.25 16h1A2.25 2.25 0 0 0 20.5 13.75V11H21ZM14 9.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0Zm-4 4a2.5 2.5 0 1 1 5 0a2.5 2.5 0 0 1-5 0Zm-1 2.25A2.25 2.25 0 0 1 11.25 13H12c1.02 0 1.95.36 2.68.95c.28.22.54.46.77.73l.03.03c.18.23.34.48.47.75c.12.26.21.53.26.83l.27 1.7c.05.3-.19.56-.5.56h-7c-.31 0-.55-.26-.5-.56l.26-1.69c.06-.4.2-.78.42-1.11c.25-.37.57-.7.93-.97Z" />
      </svg>
    ),
  },
  {
    title: 'Defesa Criminal',
    description:
      'Ser acusado de um crime é uma experiência angustiante que pode mudar sua vida. Nossa defesa criminal atua com rigor técnico e dedicação total para garantir seus direitos constitucionais em todas as fases do processo: investigação policial, audiências, júri popular e recursos. Analisamos cada detalhe, construímos estratégias sólidas e lutamos incansavelmente pela sua liberdade e dignidade. Porque todos merecem uma defesa forte, ética e comprometida com a justiça.',
    icon: (
      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M5.25 4A2.25 2.25 0 0 0 3 6.25v11.5A2.25 2.25 0 0 0 5.25 20h13.5A2.25 2.25 0 0 0 21 17.75V6.25A2.25 2.25 0 0 0 18.75 4H5.25Zm0 1.5h13.5a.75.75 0 0 1 .75.75V9h-15V6.25a.75.75 0 0 1 .75-.75Zm-.75 6V17.75c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75V11.5h-15Z" />
      </svg>
    ),
  },
  {
    title: 'Aposentadoria',
    description:
      'Você trabalhou uma vida inteira e merece receber o benefício justo. Atuamos em todos os tipos de aposentadoria — por tempo de contribuição, idade, invalidez, especial e rural — além de revisões de benefícios já concedidos. Nossa equipe domina as regras previdenciárias, incluindo as mudanças trazidas pelas reformas, e luta para que você obtenha o melhor valor possível. Cuidamos de toda a burocracia para que você tenha tranquilidade na fase que tanto merece descansar.',
    icon: (
      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2a7 7 0 0 0-7 7v1.5A2.5 2.5 0 0 0 3 13v4.5A2.5 2.5 0 0 0 5.5 20h13A2.5 2.5 0 0 0 21 17.5V13a2.5 2.5 0 0 0-2-2.45V9a7 7 0 0 0-7-7ZM7.5 9a4.5 4.5 0 0 1 9 0v1h-9V9Zm-2 4c0-.55.45-1 1-1h11a1 1 0 0 1 1 1v1.5h-13V13Zm0 3h13v1.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V16Z" />
      </svg>
    ),
  },
];

function Home() {
  const [headerTheme, setHeaderTheme] = useState<Theme>('dark');
  const themeRef = useRef<Theme>('dark');
  const [activeService, setActiveService] = useState(0);
  const serviceRefs = useRef<(HTMLElement | null)[]>([]);
  const [messageSent, setMessageSent] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const serviceSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (serviceSectionRef.current) {
        const rect = serviceSectionRef.current.getBoundingClientRect();
        const sectionScroll = Math.max(0, -rect.top);
        setScrollY(sectionScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          const target = visible[0].target as HTMLElement;
          const theme = target.dataset.headerTheme as Theme;
          if (theme && theme !== themeRef.current) {
            themeRef.current = theme;
            setHeaderTheme(theme);
          }
        }
      },
      { threshold: [0.35, 0.5, 0.65] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-service-index'));
            if (!Number.isNaN(idx)) {
              setActiveService(idx);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '-40% 0px -40% 0px' },
    );

    serviceRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen bg-background">
      <Header theme={headerTheme} />

      <section
        id="inicio"
        data-header-theme="dark"
        className="relative isolate min-h-screen overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/20 to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-8 px-4 py-24 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-6 lg:text-left">
          <div className="flex-1 text-white">
            <h1 className="mt-4 font-light leading-[1.05] text-[40px] md:text-[55px] lg:text-[75px]">
              Sienna Advogados
              <br />
              <span className="inline-flex flex-wrap justify-center gap-2 align-baseline font-light md:gap-3 lg:justify-start">
                <span className="leading-none">Desde</span>
                <span className="font-serif text-[40px] font-bold italic leading-none md:text-[55px] lg:text-[75px]">1990</span>
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/85 md:text-lg lg:mx-0">
              Estratégia jurídica sólida para proteger o que mais importa no seu negócio.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-8 md:gap-4 lg:justify-start">
              <a
                href="#contato"
                className="rounded-2xl bg-secondary px-6 py-2.5 text-base font-medium text-background shadow-sm transition hover:translate-y-[-1px] hover:shadow-md"
              >
                Contato
              </a>
              <a
                href="#sobre"
                className="rounded-2xl bg-background px-6 py-2.5 text-base font-medium text-secondary shadow-sm transition hover:translate-y-[-1px] hover:shadow-md"
              >
                Sobre
              </a>
            </div>
          </div>

          <div className="w-full max-w-sm flex-1 lg:max-w-md">
            <div className="mx-auto w-full rounded-3xl bg-white/70 p-4 backdrop-blur md:p-6 lg:ml-auto lg:mr-0">
              <div className="rounded-2xl bg-primary p-5 text-white shadow-md">
                <p className="text-sm uppercase tracking-wide text-white/70">Emergência?</p>
                <p className="mt-1 text-xl font-semibold leading-tight">Contate agora</p>
                <div className="mt-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow">
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                    <path d="M12 2a10 10 0 0 0-8.93 14.62L2 22l5.53-1.45A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 6.67 12.36l-.27.4.32 1.88-1.9-.31-.38.22A8 8 0 1 1 12 4Zm-3.38 3c-.32 0-.83.12-.83.56 0 .34.21.78.48 1.22.3.48.64.92.77 1.06.16.18.23.42.15.65-.12.36-.26.7-.42 1.02-.12.25-.23.5-.09.78.13.26.57 1.04 1.21 1.67.84.83 1.86 1.45 2.97 1.77.3.08.6.07.85-.1.27-.18.58-.47.92-.82.18-.17.44-.2.66-.08.38.2.88.46 1.44.7.5.22.98.42 1.3.57.32.14.53.24.63.4.1.14.1.71-.16 1.39-.25.68-1.45 1.17-2.02 1.25-.52.08-1.04.12-1.56.03-1.63-.29-3.54-1.22-5.07-2.73-1.53-1.51-2.45-3.42-2.73-5.04-.11-.63-.05-1.3.04-1.94.07-.48.56-1.68 1.24-1.94.46-.18.54-.11.74-.08.19.03.46.11.58.36.14.31.4.94.57 1.27.11.21.1.46-.04.66-.2.28-.42.56-.66.82-.2.22-.15.51-.08.62.28.47 1.2 1.46 1.7 1.73.14.08.33.07.45-.05.23-.26.63-.75.97-1.23.15-.2.39-.3.62-.22.48.16 1.22.39 1.34.46.12.07.2.11.22.2.03.1.03.57-.15 1.1-.17.53-.67.8-1.07.93-.22.07-.45.1-.69.05-.74-.14-1.9-.6-2.88-1.56-.98-.95-1.45-2.11-1.58-2.86-.06-.31.06-.52.28-.75.18-.18.36-.37.5-.58.12-.18.15-.4.08-.6-.14-.37-.41-1.11-.58-1.36-.07-.1-.2-.16-.33-.16Z" />
                  </svg>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-secondary p-5 text-white shadow-md">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-secondary shadow">
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                    <path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5v15a.5.5 0 0 1-.79.407L12 16.25l-5.21 3.657A.5.5 0 0 1 6 19.5v-15Z" />
                  </svg>
                </div>
                <p className="mt-3 text-xl font-semibold leading-tight">Nossos cases -&gt;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services parallax section */}
      <section
        id="servicos"
        data-header-theme="dark"
        className="relative bg-primary"
        style={{ height: `${services.length * 100 + 50}vh` }}
        ref={serviceSectionRef}
      >
        {/* Scroll sentinels - positioned absolutely */}
        <div className="absolute inset-0">
          {services.map((item, index) => (
            <div
              key={item.title}
              data-service-index={index}
              ref={(el) => {
                serviceRefs.current[index] = el;
              }}
              className="h-screen"
            />
          ))}
        </div>

        {/* Sticky overlay with the actual content */}
        <div
          className="sticky top-0 flex h-screen items-center text-white"
        >
        {/* Icons layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          {/* First wave of icons */}
          <svg
            className="absolute text-white/[0.03]"
            style={{ right: '5%', top: '15%', transform: `translateY(${-scrollY * 0.4}px)` }}
            width="140" height="140" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 2.18l6 2.25v5.66c0 4.02-2.73 7.77-6 8.83-3.27-1.06-6-4.81-6-8.83V6.43l6-2.25z"/>
          </svg>
          <svg
            className="absolute text-white/[0.04]"
            style={{ left: '75%', top: '65%', transform: `translateY(${-scrollY * 0.55}px)` }}
            width="100" height="100" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
          </svg>
          <svg
            className="absolute text-white/[0.03]"
            style={{ right: '10%', top: '50%', transform: `translateY(${-scrollY * 0.5}px) rotate(-15deg)` }}
            width="120" height="120" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M2.5 19h19v2h-19v-2zm19.57-9.36c-.21-.8-1.04-1.28-1.84-1.06L14.92 10l-6.9-6.43-1.93.51 4.14 7.17-4.97 1.33-1.97-1.54-1.45.39 1.82 3.16.77 1.33 1.6-.43 15.97-4.28c.81-.21 1.29-1.04 1.07-1.84z"/>
          </svg>
          <svg
            className="absolute text-white/[0.025]"
            style={{ right: '3%', top: '80%', transform: `translateY(${-scrollY * 0.6}px)` }}
            width="160" height="160" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
          </svg>
          <svg
            className="absolute text-white/[0.035]"
            style={{ right: '20%', top: '35%', transform: `translateY(${-scrollY * 0.45}px)` }}
            width="90" height="90" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
          </svg>
          <svg
            className="absolute text-white/[0.02]"
            style={{ left: '70%', top: '85%', transform: `translateY(${-scrollY * 0.65}px)` }}
            width="130" height="130" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
          </svg>
          
          {/* Second wave - starts below viewport */}
          <svg
            className="absolute text-white/[0.025]"
            style={{ right: '15%', top: '120%', transform: `translateY(${-scrollY * 0.5}px)` }}
            width="110" height="110" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 2.18l6 2.25v5.66c0 4.02-2.73 7.77-6 8.83-3.27-1.06-6-4.81-6-8.83V6.43l6-2.25z"/>
          </svg>
          <svg
            className="absolute text-white/[0.03]"
            style={{ left: '80%', top: '140%', transform: `translateY(${-scrollY * 0.45}px)` }}
            width="150" height="150" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
          </svg>
          <svg
            className="absolute text-white/[0.035]"
            style={{ right: '8%', top: '160%', transform: `translateY(${-scrollY * 0.55}px) rotate(10deg)` }}
            width="95" height="95" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
          </svg>
          <svg
            className="absolute text-white/[0.02]"
            style={{ left: '72%', top: '180%', transform: `translateY(${-scrollY * 0.6}px)` }}
            width="170" height="170" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
          </svg>
          
          {/* Third wave - even further below */}
          <svg
            className="absolute text-white/[0.03]"
            style={{ right: '12%', top: '220%', transform: `translateY(${-scrollY * 0.5}px)` }}
            width="130" height="130" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
          </svg>
          <svg
            className="absolute text-white/[0.025]"
            style={{ left: '78%', top: '250%', transform: `translateY(${-scrollY * 0.55}px) rotate(-10deg)` }}
            width="120" height="120" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M2.5 19h19v2h-19v-2zm19.57-9.36c-.21-.8-1.04-1.28-1.84-1.06L14.92 10l-6.9-6.43-1.93.51 4.14 7.17-4.97 1.33-1.97-1.54-1.45.39 1.82 3.16.77 1.33 1.6-.43 15.97-4.28c.81-.21 1.29-1.04 1.07-1.84z"/>
          </svg>
          <svg
            className="absolute text-white/[0.04]"
            style={{ right: '5%', top: '280%', transform: `translateY(${-scrollY * 0.45}px)` }}
            width="140" height="140" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
          </svg>
          <svg
            className="absolute text-white/[0.02]"
            style={{ left: '68%', top: '310%', transform: `translateY(${-scrollY * 0.6}px)` }}
            width="100" height="100" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
          </svg>
          
          {/* Fourth wave */}
          <svg
            className="absolute text-white/[0.03]"
            style={{ right: '18%', top: '350%', transform: `translateY(${-scrollY * 0.5}px)` }}
            width="155" height="155" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 2.18l6 2.25v5.66c0 4.02-2.73 7.77-6 8.83-3.27-1.06-6-4.81-6-8.83V6.43l6-2.25z"/>
          </svg>
          <svg
            className="absolute text-white/[0.025]"
            style={{ left: '75%', top: '380%', transform: `translateY(${-scrollY * 0.55}px)` }}
            width="115" height="115" viewBox="0 0 24 24" fill="currentColor"
          >
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
          </svg>
        </div>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 md:flex-row md:gap-16 md:px-6">
          <div className="relative flex flex-row justify-center gap-4 overflow-x-auto pb-4 md:flex-col md:gap-0 md:overflow-visible md:pb-0">
            {services.map((item, index) => {
              const active = index === activeService;
              const distance = Math.abs(index - activeService);
              const opacity = active ? 1 : distance === 1 ? 0.5 : 0.25;
              const isLast = index === services.length - 1;
              return (
                <div key={item.title} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      const target = serviceRefs.current[index];
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="group relative z-10 flex items-center gap-2 text-left transition-opacity duration-300 md:gap-4"
                    style={{ opacity }}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300 md:h-14 md:w-14 md:text-lg ${
                        active ? 'border-white bg-white text-primary' : 'border-white/30 bg-transparent text-white'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span
                      className={`hidden items-center gap-3 rounded-full px-4 py-3 transition-all duration-300 md:flex ${
                        active ? 'bg-white/10 text-white' : 'bg-white/5 text-white'
                      }`}
                    >
                      <span className={`rounded-full bg-white/10 p-2 transition-colors duration-300 ${active ? 'text-white' : 'text-white'}`}>
                        {item.icon}
                      </span>
                      <span className="text-base font-medium">{item.title}</span>
                    </span>
                  </button>
                  {!isLast && (
                    <div className="ml-7 hidden h-16 w-px bg-white/20 md:block" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative min-h-[300px] flex-1 md:min-h-0">
            {services.map((item, index) => {
              const active = index === activeService;
              return (
                <article
                  key={item.title}
                  className={`absolute inset-0 flex items-center transition-opacity duration-500 ${
                    active ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  <div className="max-w-2xl">
                    <h3 className="text-2xl font-semibold leading-tight md:text-4xl">{item.title}</h3>
                    <p className="mt-4 text-base font-light leading-relaxed text-white/85 md:mt-6 md:text-xl">{item.description}</p>
                    <div className="mt-6 md:mt-10">
                      <a
                        href="#contato"
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-base font-medium text-white transition hover:border-white hover:bg-white/10"
                      >
                        Contato
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary">
                          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                            <path d="m8.47 5.97 1.06-1.06L18.56 14l-9.03 9.09-1.06-1.06L16.44 14 8.47 5.97Z" />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      </section>

      {/* Sobre - Nossos Advogados */}
      <section
        id="sobre"
        data-header-theme="light"
        className="bg-background text-primary"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          {/* Title */}
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-secondary md:text-base">
            Sobre
          </p>
          <h2 className="mt-4 text-center text-3xl font-semibold leading-tight text-primary md:text-5xl lg:text-6xl">
            Nossos Advogados
          </h2>

          {/* Lawyers cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-16 md:gap-8 lg:grid-cols-3">
            {/* João Pedro */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={joaoPedroImg}
                  alt="João Pedro"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-primary">João Pedro</h3>
                <p className="mt-1 text-lg text-secondary">Advogado de Família</p>
              </div>
            </div>

            {/* Clarice */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={clariceImg}
                  alt="Clarice"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-primary">Clarice</h3>
                <p className="mt-1 text-lg text-secondary">Advogada Criminal</p>
              </div>
            </div>

            {/* Alessandro */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={alessandroImg}
                  alt="Alessandro"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-primary">Alessandro</h3>
                <p className="mt-1 text-lg text-secondary">Especialista em Aposentadoria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Nós */}
      <section
        data-header-theme="light"
        className="bg-background text-primary"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          {/* Title */}
          <h2 className="text-center text-3xl font-semibold leading-tight text-primary md:text-5xl lg:text-6xl">
            Sobre Nós
          </h2>

          {/* First row - Image left, text right */}
          <div className="mt-10 grid items-center gap-8 md:mt-16 md:grid-cols-2 md:gap-12">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={sobreImg1}
                alt="Escritório de advocacia"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-base leading-relaxed text-primary/80 md:text-xl">
                No nosso escritório, trazemos anos de experiência, inovação e dedicação para todo desafio legal. Nossos advogados não motivados por justiça e criar soluções para sua necessidade única.
              </p>
              <div className="mt-6 flex gap-8 md:mt-10 md:gap-12">
                <div>
                  <p className="text-3xl font-bold text-primary md:text-5xl">20+</p>
                  <p className="mt-1 text-sm text-secondary md:mt-2 md:text-lg">Anos de<br />experiência</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary md:text-5xl">300+</p>
                  <p className="mt-1 text-sm text-secondary md:mt-2 md:text-lg">Casos<br />Ganhos</p>
                </div>
              </div>
            </div>
          </div>

          {/* Second row - Text left, image right */}
          <div className="mt-12 grid items-center gap-8 md:mt-20 md:grid-cols-2 md:gap-12">
            <div className="order-2 md:order-1">
              <p className="text-base leading-relaxed text-primary/80 md:text-xl">
                Em <span className="font-semibold text-primary">Sienna Advogados</span> levamos todo caso de maneira única, contando sempre com anos de experiência. Surgimos para priorizar nossos representados, tratando todos de maneira especial e única, dando a caso seu devido respeito.
              </p>
              <div className="mt-8">
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-medium text-white transition hover:bg-primary/90"
                >
                  Entre em contato
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M13.293 4.293a1 1 0 0 1 1.414 0l7 7a1 1 0 0 1 0 1.414l-7 7a1 1 0 0 1-1.414-1.414L18.586 13H3a1 1 0 1 1 0-2h15.586l-5.293-5.293a1 1 0 0 1 0-1.414z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="order-1 overflow-hidden rounded-2xl md:order-2">
              <img
                src={sobreImg2}
                alt="Estátua da justiça"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="contato"
        data-header-theme="dark"
        className="bg-primary text-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <p className="text-sm uppercase tracking-[0.2em] text-white/70">Contato</p>
          <h2 className="mt-3 text-2xl font-semibold md:text-4xl">Fale com nosso time</h2>
          
          <div className="mt-8 grid gap-8 md:mt-12 md:gap-12 lg:grid-cols-2">
            {/* Mapa */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Alameda+Augusto+Stellfeld,+203,+Curitiba"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-2xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3602.7!2d-49.2732!3d-25.4284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce4131c9c3b05%3A0x0!2sAlameda%20Augusto%20Stellfeld%2C%20203!5e0!3m2!1spt-BR!2sbr!4v1704000000000"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none rounded-2xl md:h-[400px]"
              />
              <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-primary/60 to-transparent p-6 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-lg font-medium text-white">Abrir no Google Maps</p>
              </div>
            </a>

            {/* Formulário */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMessageSent(true);
              }}
              className="flex flex-col gap-4"
            >
              <div>
                <label htmlFor="nome" className="mb-2 block text-sm font-medium text-white/80">
                  Nome
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm transition focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/80">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm transition focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label htmlFor="telefone" className="mb-2 block text-sm font-medium text-white/80">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm transition focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder="(00) 00000-0000"
                />
              </div>
              <div>
                <label htmlFor="mensagem" className="mb-2 block text-sm font-medium text-white/80">
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm transition focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder="Como podemos ajudá-lo?"
                />
              </div>
              <button
                type="submit"
                className="mt-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-primary transition hover:bg-white/90"
              >
                Enviar mensagem
              </button>
              {messageSent && (
                <p className="mt-2 text-sm text-white/70">
                  Recebemos sua mensagem e entraremos em contato em breve.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#061620] py-6 text-center">
        <p className="text-sm text-white/50">
          Feito por <span className="font-medium text-white/70">Kystone Group</span>
        </p>
      </footer>
    </main>
  );
}

export default Home;
