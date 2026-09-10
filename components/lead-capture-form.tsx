'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react'

const initialForm = { name: '', email: '', organization: '', role: '', message: '' }

export function LeadCaptureForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('loading')
    setError('')

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Não foi possível enviar seus dados.')
      setStatus('success')
      setForm(initialForm)
    } catch (submissionError) {
      setStatus('error')
      setError(submissionError instanceof Error ? submissionError.message : 'Tente novamente.')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-[390px] w-full min-w-0 flex-col justify-between rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-2xl shadow-black/10 sm:min-h-[430px] sm:rounded-[2rem] sm:p-10">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check aria-hidden="true" />
        </div>
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Recebemos seu contato</p>
          <h2 className="max-w-sm text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl">Obrigado por iniciar essa conversa.</h2>
          <p className="mt-5 max-w-sm leading-7 text-muted-foreground">Nossa equipe entrará em contato em breve para entender como podemos caminhar juntos.</p>
        </div>
        <button type="button" onClick={() => setStatus('idle')} className="flex items-center gap-2 self-start text-sm font-semibold text-foreground transition-opacity hover:opacity-60">Enviar outro contato <ArrowUpRight aria-hidden="true" /></button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full min-w-0 rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-2xl shadow-black/10 sm:rounded-[2rem] sm:p-8">
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Vamos conversar</p>
        <h2 className="text-2xl font-medium tracking-[-0.035em] text-foreground">Conte um pouco sobre você.</h2>
      </div>
      <div className="flex flex-col gap-5">
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Nome completo <input required value={form.name} onChange={(event) => updateField('name', event.target.value)} className="h-12 rounded-xl border border-input bg-background px-4 font-normal outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10" placeholder="Seu nome" /></label>
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">E-mail profissional <input required type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} className="h-12 rounded-xl border border-input bg-background px-4 font-normal outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10" placeholder="voce@organizacao.org.br" /></label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Instituição <input required value={form.organization} onChange={(event) => updateField('organization', event.target.value)} className="h-12 rounded-xl border border-input bg-background px-4 font-normal outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10" placeholder="Nome da instituição" /></label>
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Sua função <select required value={form.role} onChange={(event) => updateField('role', event.target.value)} className="h-12 rounded-xl border border-input bg-background px-4 font-normal outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"><option value="" disabled>Selecione</option><option>Liderança</option><option>Gestão</option><option>Comunicação</option><option>Outro</option></select></label>
        </div>
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Como podemos ajudar? <textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} className="min-h-24 resize-none rounded-xl border border-input bg-background px-4 py-3 font-normal outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10" placeholder="Escreva uma mensagem (opcional)" /></label>
        {status === 'error' && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <button disabled={status === 'loading'} className="mt-1 flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01] hover:bg-primary/90 disabled:cursor-wait disabled:opacity-70">{status === 'loading' ? <><LoaderCircle className="animate-spin" aria-hidden="true" /> Enviando...</> : <>Quero saber mais <ArrowUpRight aria-hidden="true" /></>}</button>
      </div>
      <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">Seus dados serão usados apenas para o contato da COLEB.</p>
    </form>
  )
}

export default LeadCaptureForm
