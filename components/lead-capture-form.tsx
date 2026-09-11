'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react'

const GOOGLE_SHEETS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyUnA8FDNYpMeSwSSLy-PbqS7ATabYBgB8kcorXtpw0bGlAOeM-7_uEBU4FJzlGYbF0/exec'
const initialForm = { name: '', email: '', whatsapp: '', role: '', church: '', address: '' }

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
    if (!GOOGLE_SHEETS_ENDPOINT.startsWith('https://script.google.com/macros/s/')) {
      setStatus('error')
      setError('O endpoint do Google Sheets não está configurado corretamente.')
      return
    }
    try {
      await fetch(GOOGLE_SHEETS_ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(form) })
      setStatus('success')
      setForm(initialForm)
    } catch (submissionError) {
      setStatus('error')
      setError(submissionError instanceof Error ? submissionError.message : 'Não foi possível enviar. Tente novamente.')
    }
  }

  if (status === 'success') return <div className="flex min-h-[390px] w-full flex-col justify-between rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-2xl shadow-black/10 sm:min-h-[430px] sm:rounded-[2rem] sm:p-10"><div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check aria-hidden="true" /></div><div><p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Recebemos seu contato</p><h2 className="max-w-sm text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl">Obrigado por iniciar essa conversa.</h2><p className="mt-5 max-w-sm leading-7 text-muted-foreground">Seu cadastro foi enviado para a equipe COLEB. Entraremos em contato em breve.</p></div><button type="button" onClick={() => setStatus('idle')} className="flex items-center gap-2 self-start text-sm font-semibold text-foreground transition-opacity hover:opacity-60">Enviar outro contato <ArrowUpRight aria-hidden="true" /></button></div>

  const inputClass = 'h-12 rounded-xl border border-input bg-background px-4 font-normal outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10'
  return <form onSubmit={handleSubmit} className="w-full min-w-0 rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-2xl shadow-black/10 sm:rounded-[2rem] sm:p-8"><div className="mb-7"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Seja membro do COLEB</p><h2 className="text-2xl font-medium tracking-[-0.035em] text-foreground">Preencha o cadastro e se inscreva no conselho.</h2></div><div className="flex flex-col gap-5"><label className="flex flex-col gap-2 text-sm font-medium text-foreground">Nome completo<input required value={form.name} onChange={(e) => updateField('name', e.target.value)} className={inputClass} placeholder="Seu nome" /></label><div className="grid gap-5 sm:grid-cols-2"><label className="flex flex-col gap-2 text-sm font-medium text-foreground">E-mail<input required type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} className={inputClass} placeholder="voce@email.com" /></label><label className="flex flex-col gap-2 text-sm font-medium text-foreground">WhatsApp<input required value={form.whatsapp} onChange={(e) => updateField('whatsapp', e.target.value)} className={inputClass} placeholder="(00) 00000-0000" /></label></div><label className="flex flex-col gap-2 text-sm font-medium text-foreground">Cargo Ministerial<input required value={form.role} onChange={(e) => updateField('role', e.target.value)} className={inputClass} placeholder="Seu cargo ou função" /></label><label className="flex flex-col gap-2 text-sm font-medium text-foreground">Igreja que faz parte<input required value={form.church} onChange={(e) => updateField('church', e.target.value)} className={inputClass} placeholder="Nome da igreja" /></label><label className="flex flex-col gap-2 text-sm font-medium text-foreground">Endereço<input required value={form.address} onChange={(e) => updateField('address', e.target.value)} className={inputClass} placeholder="Cidade, estado e país" /></label>{status === 'error' && <p role="alert" className="text-sm text-destructive">{error}</p>}<button disabled={status === 'loading'} className="mt-1 flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01] hover:bg-primary/90 disabled:cursor-wait disabled:opacity-70">{status === 'loading' ? <><LoaderCircle className="animate-spin" aria-hidden="true" /> Enviando...</> : <>Quero fazer parte <ArrowUpRight aria-hidden="true" /></>}</button></div><p className="mt-5 text-center text-xs leading-5 text-muted-foreground">Seus dados serão usados apenas para o contato da COLEB.</p></form>
}

export default LeadCaptureForm
