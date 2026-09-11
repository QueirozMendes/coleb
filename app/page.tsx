import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { LeadCaptureForm } from '@/components/lead-capture-form'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zVXDYTU6Wh9YZEVT2XQaxNKC7zSdqt.png'
const logoCompacta = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sem%20nome-VxFaY29xAaIL4Z8Q8388diK6nRmMVI.png'

const leaders = [
  {
    role: 'Presidente Fundador',
    name: 'Apóstolo César Augusto',
    location: 'São Paulo',
  },
  {
    role: 'Presidente Estadual',
    name: 'Bispo Joas Garcia',
    location: '',
  },
  {
    role: 'Vice Presidente',
    name: 'Bispo Ovídio Prudente',
    location: '',
  },
]
const pillars = [
  ['Comunhão', 'Relacionamentos saudáveis entre líderes e a unidade do Corpo de Cristo.'],
  ['Conexão', 'Aproximar ministérios e lideranças para transformar ajuda mútua em prática.'],
  ['Colaboração', 'Apoio, orientação e troca de experiências para iniciativas que abençoem a sociedade.'],
  ['Ministração e Intercessão', 'Cobertura espiritual para cada líder, reconhecendo que nossa direção vem do Senhor.'],
  ['Representação Pública e Profética', 'Defesa da vida, da família, da liberdade religiosa, da ética, da educação e da cultura de paz.'],
]

export default function Page() {
  return <main className="min-h-screen overflow-hidden bg-background text-foreground"><section className="relative flex min-h-screen flex-col"><header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 sm:py-7 lg:px-10"><a href="#inicio" aria-label="COLEB início" className="flex h-14 max-w-[58vw] items-center sm:h-16 sm:max-w-none"><img src={logoUrl} alt="COLEB — Conselho de Líderes Evangélicos no Brasil" className="block h-full w-auto max-w-full object-contain" /></a><a href="#contato" className="hidden items-center gap-2 text-sm font-semibold text-foreground transition-opacity hover:opacity-60 sm:flex">Seja membro <ArrowUpRight aria-hidden="true" /></a></header><div id="inicio" className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 pb-12 pt-6 sm:gap-14 sm:px-6 sm:pb-16 sm:pt-8 lg:grid-cols-[1fr_0.8fr] lg:gap-24 lg:px-10 lg:pb-24 lg:pt-14"><div className="relative z-10 max-w-2xl"><div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground"><span className="size-2 rounded-full bg-brand-yellow" /> Uma rede para caminhar juntos</div><h1 className="max-w-3xl text-balance text-[2.75rem] font-medium leading-[0.98] tracking-[-0.06em] text-foreground min-[380px]:text-5xl sm:text-7xl lg:text-[5.8rem]">Liderança que <span className="text-brand-blue">conecta.</span></h1><p className="mt-8 max-w-lg text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">O Conselho de Líderes Evangélicos no Brasil existe para servir, fortalecer e inspirar líderes que influenciam vidas e transformam realidades.</p><a href="#sobre" className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">Conheça o COLEB <ArrowDown aria-hidden="true" /></a></div><div id="contato" className="relative z-10 w-full max-w-xl lg:justify-self-end"><LeadCaptureForm /></div></div></section><section id="sobre" className="border-t border-border/70 bg-card/50 px-4 py-20 sm:px-6 sm:py-28 lg:px-10"><div className="mx-auto max-w-7xl"><div className="max-w-3xl"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-green">Uma iniciativa de unidade</p><h2 className="text-balance text-4xl font-medium tracking-[-0.05em] sm:text-6xl">Cinco pilares para fortalecer a liderança cristã.</h2><p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">O COLEB nasceu com o propósito de fortalecer a liderança cristã por meio de relacionamentos, parceria, serviço e uma presença que gere impacto positivo no Brasil.</p></div><div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{pillars.map(([title, text]) => <article key={title} className="rounded-3xl border border-border/70 bg-background p-6 sm:p-8"><CheckCircle2 className="mb-8 text-brand-blue" aria-hidden="true" /><h3 className="text-xl font-semibold tracking-[-0.03em]">{title}</h3><p className="mt-3 leading-7 text-muted-foreground">{text}</p></article>)}</div></div></section><section className="bg-primary px-4 py-20 text-primary-foreground sm:px-6 sm:py-28 lg:px-10"><div className="mx-auto max-w-4xl text-center"><p className="text-xl leading-8 sm:text-3xl sm:leading-10">“Para que todos sejam um, como tu, ó Pai, o és em mim, e eu em ti; que também eles sejam um em nós, para que o mundo creia que tu me enviaste.”</p><p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">João 17:21 — Oração sacerdotal de Jesus</p></div></section><footer className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-border/70 px-4 py-6 text-xs leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-7 lg:px-10"><span>COLEB — Conselho de Líderes Evangélicos no Brasil</span><span>Servir, fortalecer e inspirar.</span></footer><section className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10"><div className="mb-10 flex flex-col gap-4 sm:mb-14"><div className="flex items-center gap-3"><img src={logoCompacta} alt="Símbolo COLEB" className="size-[50px] object-contain" /><p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Liderança do conselho</p></div><h2 className="max-w-3xl text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">Conheça quem lidera o COLEB</h2></div><div className="grid gap-6 sm:grid-cols-3 lg:gap-8">{leaders.map((leader) => (<article key={leader.role} className="rounded-2xl border border-border/50 bg-card/50 p-7 transition-colors hover:border-brand-blue/40 sm:p-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">{leader.role}</p><h3 className="text-xl font-semibold text-foreground">{leader.name}</h3>{leader.location && <p className="mt-2 text-sm text-muted-foreground">{leader.location}</p>}</article>))}</div></section></main>
}
