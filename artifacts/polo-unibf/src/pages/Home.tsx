import { useState } from 'react';
import { Link } from 'wouter';
import { Search, MessageCircle } from 'lucide-react';
import { courses } from '@/data/courses';
import { getCourseMessage, openWhatsApp } from '@/lib/whatsapp';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { KellyIntroSection } from '@/components/home/KellyIntroSection';
import { ModalityCards } from '@/components/home/ModalityCards';
import { WhyUsSection } from '@/components/home/WhyUsSection';
import { CourseHighlights } from '@/components/home/CourseHighlights';
import { AuthoritySection } from '@/components/home/AuthoritySection';
import { AboutPreviewSection } from '@/components/home/AboutPreviewSection';
import { NewsSection } from '@/components/home/NewsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { LocationSection } from '@/components/home/LocationSection';
import { FaqPreviewSection } from '@/components/home/FaqPreviewSection';
import { FinalCTA } from '@/components/home/FinalCTA';
import { DigitalEcosystemSection } from '@/components/home/DigitalEcosystemSection';


const modalities = ['Todos', 'Graduação', 'Pós-graduação', 'Tecnólogo', 'Extensão'] as const;

function CourseFinder() {
  const [modality, setModality] = useState<(typeof modalities)[number]>('Todos');
  const [search, setSearch] = useState('');
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const matches = courses.filter((course) =>
    (modality === 'Todos' || course.modality === modality) &&
    normalize(course.title + ' ' + course.area).includes(normalize(search))
  );
  const [expanded, setExpanded] = useState(false);
  const displayed = expanded ? matches : matches.slice(0, 6);

  return (
    <section id="encontre-seu-curso" aria-labelledby="finder-heading" className="bg-[#f4f9f7] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-[#003B5C]/10 bg-white p-5 shadow-sm sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#006b43]">Orientação do polo local</p>
            <h2 id="finder-heading" className="mt-2 text-3xl font-bold tracking-tight text-[#003B5C] sm:text-4xl">Qual é o seu próximo passo?</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">Explore opções de formação e consulte a disponibilidade diretamente com a equipe da professora Kelly.</p>
          </div>
          <Link href="/cursos" className="text-sm font-semibold text-[#006b43] underline underline-offset-4">Ver catálogo completo</Link>
        </div>
        <div className="mt-7 flex flex-wrap gap-2" aria-label="Filtrar tipo de formação">
          {modalities.map((item) => (
            <button key={item} type="button" aria-pressed={modality === item}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B5C] ${modality === item ? 'border-[#003B5C] bg-[#003B5C] text-white' : 'border-[#003B5C]/20 bg-white text-[#003B5C]'}`}
              onClick={() => { setModality(item); setExpanded(false); }}>
              {item}
            </button>
          ))}
        </div>
        <label htmlFor="polo-course-search" className="mt-5 block text-sm font-semibold text-[#003B5C]">Buscar pela área ou nome do curso</label>
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#003B5C]/25 px-4 focus-within:border-[#003B5C]">
          <Search size={19} className="shrink-0 text-[#006b43]" aria-hidden="true" />
          <input id="polo-course-search" type="search" value={search} maxLength={100}
            onChange={(event) => { setSearch(event.target.value); setExpanded(false); }}
            placeholder="Ex.: Pedagogia, Administração, Saúde"
            className="min-h-12 w-full bg-transparent text-[#003B5C] outline-none" />
        </div>
        <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">{matches.length} {matches.length === 1 ? 'opção encontrada' : 'opções encontradas'}</p>
        {matches.length === 0 ? (
          <p className="mt-5 rounded-xl bg-muted/40 p-4 text-sm">Nenhuma opção nesta busca. Experimente outro termo ou fale com a equipe do polo para receber orientação.</p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((course) => (
              <article key={course.id} className="flex flex-col rounded-2xl border border-[#003B5C]/10 p-4">
                <p className="text-xs font-semibold text-[#006b43]">{course.modality} · {course.area}</p>
                <h3 className="mb-4 mt-2 flex-1 text-lg font-bold text-[#003B5C]">{course.title}</h3>
                <button type="button" onClick={() => openWhatsApp(getCourseMessage(course.title), 'course_finder')}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#003B5C] px-3 py-2 text-sm font-semibold text-white hover:bg-[#002f4b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B5C]">
                  <MessageCircle size={17} aria-hidden="true" /> Consultar disponibilidade
                </button>
              </article>
            ))}
          </div>
        )}
        {matches.length > 6 && !expanded && <button type="button" onClick={() => setExpanded(true)} className="mt-5 min-h-11 rounded-xl border border-[#003B5C]/20 px-4 text-sm font-semibold text-[#003B5C]">Mostrar todas as opções</button>}
        <div className="mt-7 rounded-2xl bg-[#f4f9f7] p-4 sm:flex sm:items-center sm:justify-between sm:gap-5">
          <div>
            <p className="font-bold text-[#003B5C]">Ainda está em dúvida?</p>
            <p className="mt-1 text-sm text-muted-foreground">Converse com a equipe do polo para confirmar cursos, modalidades, valores e matrícula.</p>
          </div>
          <button type="button" onClick={() => openWhatsApp('Olá! Vim pelo site do Polo UniBF Cristalina-GO e gostaria de orientação para escolher um curso.', 'course_finder')}
            className="mt-3 inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[#006b43] px-5 text-sm font-semibold text-white sm:mt-0">Pedir orientação</button>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">A lista é informativa e não garante oferta no polo. O WhatsApp abre para você revisar e enviar a mensagem. Nenhum dado de contato é armazenado nesta busca.</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col w-full">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CourseFinder />
        <ModalityCards />
        <CourseHighlights />
        <KellyIntroSection />
        <DigitalEcosystemSection />
        <WhyUsSection />
        <AboutPreviewSection />
        <TestimonialsSection />
        <NewsSection />
        <AuthoritySection />
        <LocationSection />
        <FaqPreviewSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
