import { NextResponse } from 'next/server'
import { z } from 'zod'
import { sql } from 'drizzle-orm'
import { db } from '@/lib/db'

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  organization: z.string().trim().min(2).max(160),
  role: z.string().trim().min(2).max(80),
  message: z.string().trim().max(2000).optional().default(''),
})

export async function POST(request: Request) {
  try {
    const payload = leadSchema.parse(await request.json())
    await db.execute(sql`INSERT INTO leads (name, email, organization, role, message) VALUES (${payload.name}, ${payload.email}, ${payload.organization}, ${payload.role}, ${payload.message})`)
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: 'Confira os campos preenchidos.' }, { status: 400 })
    console.error('[v0] Lead submission failed:', error)
    return NextResponse.json({ error: 'Não foi possível concluir o envio.' }, { status: 500 })
  }
}
