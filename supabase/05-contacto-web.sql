-- Mundo Jurídico: solo datos expresamente destinados a la página pública.
begin;
create table public.mj_contacto_web (
 id integer primary key check (id = 1),
 correo text not null check (length(correo) <= 254 and correo ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
 correo_citas text not null default '' check (correo_citas = '' or (length(correo_citas) <= 254 and correo_citas ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')),
 correo_confirmado boolean not null default false,
 facebook text not null default '',
 instagram text not null default '',
 whatsapp text not null default '',
 linkedin text not null default '',
 tiktok text not null default '',
 youtube text not null default '',
 x text not null default '',
 check (facebook = '' or (length(facebook)<=2048 and facebook ~ '^https://(www[.])?facebook[.]com/[^[:space:]]+$')),
 check (instagram = '' or (length(instagram)<=2048 and instagram ~ '^https://(www[.])?instagram[.]com/[^[:space:]]+$')),
 check (whatsapp = '' or whatsapp ~ '^https://wa[.]me/[1-9][0-9]{7,14}$'),
 check (linkedin = '' or (length(linkedin)<=2048 and linkedin ~ '^https://([a-z]+[.])?linkedin[.]com/[^[:space:]]+$')),
 check (tiktok = '' or (length(tiktok)<=2048 and tiktok ~ '^https://(www[.]|vm[.])?tiktok[.]com/[^[:space:]]+$')),
 check (youtube = '' or (length(youtube)<=2048 and youtube ~ '^https://((www[.]|m[.])?youtube[.]com|youtu[.]be)/[^[:space:]]+$')),
 check (x = '' or (length(x)<=2048 and x ~ '^https://(www[.])?(x[.]com|twitter[.]com)/[^[:space:]]+$'))
);
alter table public.mj_contacto_web enable row level security;
revoke all on public.mj_contacto_web from public, anon, authenticated;
grant select on public.mj_contacto_web to anon, authenticated;
grant update (correo, correo_citas, correo_confirmado, facebook, instagram, whatsapp, linkedin, tiktok, youtube, x) on public.mj_contacto_web to authenticated;
create policy mj_contacto_lectura on public.mj_contacto_web for select to anon, authenticated using (id=1);
create policy mj_contacto_admin on public.mj_contacto_web for update to authenticated
 using (id=1 and (select auth.jwt())->'app_metadata'->>'app_role' = 'admin')
 with check (id=1 and (select auth.jwt())->'app_metadata'->>'app_role' = 'admin');
insert into public.mj_contacto_web (id, correo, whatsapp, linkedin)
 values (1, 'contacto@viper-ec.com','https://wa.me/593980446218','https://www.linkedin.com/in/gregorio-morales-02299ab9/');
commit;
