'use client'
import { useState } from 'react'

export default function Register() {
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name: '', store: '', country: 'SA', phone: '', insta: '', tiktok: '', whatsapp: '' })
  if (done) return (
    <div style={{ maxWidth: 500, margin: '40px auto', background: '#fff', padding: 30, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ fontSize: 60 }}>🎉</div>
      <h1>تم استلام طلبك!</h1>
      <p>أهلا بك يا {form.name} في قفه 🧺</p>
      <p>متجر <b>{form.store}</b> بيتفعل خلال 24 ساعة، وبنرسل لك واتساب.</p>
      <a href="/" style={{ display: 'block', background: '#111', color: '#fff', padding: 14, borderRadius: 12, textDecoration: 'none', fontWeight: 800 }}>ارجع للرئيسية ←</a>
    </div>
  )
  return (
    <div style={{ maxWidth: 600, margin: '20px auto', background: '#fff', padding: 24, borderRadius: 20 }}>
      <h1 style={{ textAlign: 'center' }}>افتح متجرك في قفه 🧺</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>مجاني - بدون عمولة أول شهر</p>
      {['name','store','phone','insta','tiktok','whatsapp'].map(k => (
        <div key={k} style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: 4 }}>{k === 'name' ? 'اسمك' : k === 'store' ? 'اسم المتجر' : k === 'phone' ? 'رقم الجوال' : k === 'insta' ? 'انستقرام' : k === 'tiktok' ? 'تيك توك' : 'واتساب'}</label>
          <input value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} placeholder={k === 'insta' ? 'https://instagram.com/...' : k === 'tiktok' ? 'https://tiktok.com/...' : k === 'whatsapp' ? 'https://wa.me/...' : ''} style={{ width: '100%', padding: 12, border: '1px solid #ddd', borderRadius: 10, boxSizing: 'border-box' }} />
        </div>
      ))}
      <label style={{ display: 'block', fontWeight: 700, marginBottom: 4 }}>الدولة</label>
      <select value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #ddd', borderRadius: 10, marginBottom: 16 }}>
        <option value="SA">🇸🇦 السعودية</option>
        <option value="SD">🇸🇩 السودان</option>
      </select>
      <button onClick={() => { if (!form.name || !form.store) return alert('اكتب اسمك واسم المتجر'); setDone(true) }} style={{ width: '100%', background: '#C9A227', color: '#111', padding: 14, border: 0, borderRadius: 12, fontWeight: 900, fontSize: 16, cursor: 'pointer' }}>سجل متجري الآن 🚀</button>
    </div>
  )
}
