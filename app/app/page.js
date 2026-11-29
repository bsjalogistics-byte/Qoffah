'use client'
import { useState } from 'react'

const STORES = [
  { id: 1, name: 'مذاق القهوة', country: 'SA', currency: 'ر.س', color: '#8B5A2B', emoji: '☕', products: [
    { id: 101, name: 'قهوة عربية 500g', price: 85, old: 110, emoji: '☕', cat: 'قهوة' },
    { id: 102, name: 'قهوة كولومبية', price: 95, emoji: '🫘', cat: 'قهوة' },
  ]},
  { id: 2, name: 'عبير العود', country: 'SD', currency: 'ج.س', color: '#8A1538', emoji: '🌸', products: [
    { id: 201, name: 'عود ملكي', price: 45000, old: 52000, emoji: '🪵', cat: 'عطور' },
    { id: 202, name: 'مسك أبيض', price: 18000, emoji: '🧴', cat: 'عطور' },
  ]},
  { id: 3, name: 'دكان الأناقة', country: 'SA', currency: 'ر.س', color: '#111', emoji: '👕', products: [
    { id: 301, name: 'هودي أسود', price: 145, old: 180, emoji: '🧥', cat: 'ملابس' },
    { id: 302, name: 'سماعة بلوتوث', price: 199, emoji: '🎧', cat: 'جوالات' },
  ]},
]

export default function Home() {
  const [filter, setFilter] = useState('الكل')
  const [q, setQ] = useState('')
  const all = STORES.flatMap(s => s.products.map(p => ({ ...p, store: s })))
  const list = all.filter(p => {
    if (filter !== 'الكل' && p.cat !== filter) return false
    if (q && !p.name.includes(q)) return false
    return true
  })

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg,#C9A227,#FFD700)', padding: 30, textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>كل القفف في قفة واحدة 🧺</h1>
        <p>تسوق من متاجر السعودية والسودان - مثل نون وأمازون</p>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="دور على أي منتج... عطر، جوال، سماعة" style={{ width: '100%', maxWidth: 500, padding: 14, border: 0, borderRadius: 999, marginTop: 10 }} />
      </div>

      <div style={{ maxWidth: 1200, margin: 'auto', padding: 16 }}>
        <div style={{ display: 'flex', gap: 8, overflow: 'auto', paddingBottom: 10 }}>
          {['الكل','قهوة','عطور','ملابس','جوالات'].map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{ border: '1px solid #eee', background: filter===c ? '#111':'#fff', color: filter===c ? '#fff':'#111', padding: '8px 16px', borderRadius: 999, cursor: 'pointer', fontWeight: 700 }}>{c}</button>
          ))}
        </div>

        <h3>🔥 منتجات اليوم - {list.length} منتج</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 14 }}>
          {list.map(p => (
            <a key={p.id} href={`/store/${p.store.id}`} style={{ textDecoration: 'none', color: '#111', background: '#fff', borderRadius: 16, overflow: 'hidden', display: 'block', boxShadow: '0 2px 8px rgba(0,0,0,.05)' }}>
              <div style={{ height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, background: '#FAFAFA' }}>{p.emoji}</div>
              <div style={{ padding: 12 }}>
                <div style={{ fontSize: 12, color: '#666' }}>{p.store.emoji} {p.store.name} • {p.store.country === 'SA' ? '🇸🇦' : '🇸🇩'}</div>
                <b style={{ display: 'block', margin: '6px 0' }}>{p.name}</b>
                <div style={{ fontWeight: 900 }}>{p.old && <span style={{ color: '#999', textDecoration: 'line-through', fontSize: 12, marginLeft: 6 }}>{p.old}</span>}{p.price} {p.store.currency}</div>
                <div style={{ background: '#111', color: '#fff', textAlign: 'center', padding: 10, borderRadius: 10, marginTop: 8, fontWeight: 800 }}>ادخل للمتجر →</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
