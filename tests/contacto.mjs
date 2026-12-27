import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite()
await db.exec("create role anon;create role authenticated;create schema auth;create function auth.jwt() returns jsonb language sql stable as $$select current_setting('request.jwt.claims')::jsonb$$;grant usage on schema auth to authenticated;")
await db.exec(fs.readFileSync("supabase/05-contacto-web.sql","utf8"))
await db.exec('set role anon')
assert.equal((await db.query('select id from mj_contacto_web')).rows.length,1)
await assert.rejects(db.exec("update mj_contacto_web set correo='x@example.com'"))
for (const role of ['abogado','personal','cliente','admin']) {
 await db.exec(`reset role;set role authenticated;set request.jwt.claims='{"app_metadata":{"app_role":"${role}"}}'`)
 const r=await db.query("update mj_contacto_web set correo_citas='citas@example.com',instagram='https://instagram.com/prueba' returning id")
 assert.equal(r.rows.length, role==='admin'?1:0)
 console.log(role,r.rows.length)
}
await assert.rejects(db.exec("update mj_contacto_web set instagram='https://instagram.com.example.org/prueba'"))
await assert.rejects(db.exec("update mj_contacto_web set correo_citas='invalid'"))
console.log('OK')
