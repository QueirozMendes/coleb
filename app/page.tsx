import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { LeadCaptureForm } from '@/components/lead-capture-form'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20-%20COLEB%20%281%29-gJowFXwIzG6nUEtpLSKAzJKDBAf6YU.png'

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <section className="relative flex min-h-screen flex-col">
        <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 sm:py-7 lg:px-10">
          <a href="#inicio" aria-label="COLEB início" className="flex items-center gap-3"><span className="block h-10 w-24 overflow-hidden sm:h-12 sm:w-32"><img src={logoUrl} alt="Símbolo COLEB" className="h-auto w-full max-w-none origin-center scale-[1.35] object-contain object-center sm:scale-[1.25]" /></span><span className="text-xl font-semibold tracking-[-0.06em] text-foreground sm:text-2xl">COLEB</span></a>
          <a href="#contato" className="hidden items-center gap-2 text-sm font-semibold text-foreground transition-opacity hover:opacity-60 sm:flex">Fale conosco <ArrowUpRight aria-hidden="true" /></a>
        </header>

        <div id="inicio" className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 pb-12 pt-6 sm:gap-14 sm:px-6 sm:pb-16 sm:pt-8 lg:grid-cols-[1fr_0.8fr] lg:gap-24 lg:px-10 lg:pb-24 lg:pt-14">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground"><span className="size-2 rounded-full bg-brand-yellow shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand-yellow)_16%,transparent)]" /> Uma nova forma de construir juntos</div>
            <h1 className="max-w-3xl text-balance text-[2.75rem] font-medium leading-[0.98] tracking-[-0.06em] text-foreground min-[380px]:text-5xl sm:text-7xl lg:text-[5.8rem]">Liderança que <span className="text-brand-blue">conecta.</span></h1>
            <p className="mt-8 max-w-lg text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">A COLEB aproxima pessoas, ideias e instituições para fortalecer uma voz de propósito no Brasil.</p>
            <a href="#contato" className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">Quero fazer parte <ArrowDown aria-hidden="true" /></a>
          </div>

          <div id="contato" className="relative z-10 w-full max-w-xl lg:justify-self-end"><LeadCaptureForm /></div>
          <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-1/2 hidden size-[34rem] -translate-y-1/2 rounded-full border-[5rem] border-brand-blue/10 lg:block" /><div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-[42%] hidden size-72 rounded-full border-[3rem] border-brand-yellow/10 lg:block" /><div aria-hidden="true" className="pointer-events-none absolute right-[18%] top-20 hidden size-40 rounded-full border-[2rem] border-brand-green/10 lg:block" />
        </div>
      </section>
      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-border/70 px-4 py-6 text-xs leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-7 lg:px-10"><span>COLEB — Conselho de Líderes Evangélicos no Brasil</span><span>Construindo pontes para o futuro.</span></footer>
    </main>
  )
}
