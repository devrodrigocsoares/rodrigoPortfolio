import type { VercelRequest, VercelResponse } from '@vercel/node'

export const config = { api: { bodyParser: false } }

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  try {
    // Collect raw body
    const chunks: Buffer[] = []
    for await (const chunk of req) chunks.push(Buffer.from(chunk))
    const body = Buffer.concat(chunks)

    // Forward the multipart form to file.io
    const contentType = req.headers['content-type'] ?? 'multipart/form-data'
    const upstream = await fetch('https://file.io?expires=14d', {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body,
    })

    const json = await upstream.json() as { success: boolean; link?: string }

    if (json.success && json.link) {
      return res.status(200).json({ link: json.link })
    }

    return res.status(500).json({ error: 'Upload falhou' })
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno' })
  }
}
