import Fastify from 'fastify'
import Database from 'better-sqlite3'
import { z } from 'zod'
const db = new Database('flags.db'); db.pragma('journal_mode = WAL')
db.exec(`CREATE TABLE IF NOT EXISTS flag (key TEXT PRIMARY KEY, enabled INTEGER DEFAULT 0, description TEXT)`)
const app = Fastify()
const Flag = z.object({ key: z.string(), enabled: z.boolean(), description: z.string().optional() })
app.get('/flags', (_req, reply)=>{
  const rows = db.prepare('SELECT key, enabled, description FROM flag').all()
  reply.send(rows.map(r=>({...r, enabled: !!r.enabled})))
})
app.post('/flags', async (req, reply)=>{
  const d = Flag.parse(req.body)
  db.prepare('INSERT OR REPLACE INTO flag(key,enabled,description) VALUES (?,?,?)').run(d.key, d.enabled?1:0, d.description||null)
  reply.send({ok:true})
})
app.get('/flags/:key', (req, reply)=>{
  // @ts-ignore
  const { key } = req.params
  const r = db.prepare('SELECT key, enabled FROM flag WHERE key=?').get(key)
  reply.send({ key, enabled: !!(r?.enabled ?? 0) })
})
app.listen({ port: 4001 }).then(()=> console.log('Feature Flags on http://localhost:4001'))
