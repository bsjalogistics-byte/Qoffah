'use client'
import { useState } from 'react'

export default function Register() {
  const [country, setCountry] = useState('SA')
  const [docType, setDocType] = useState('commercial')
  const [form, setForm] = useState({ email: '', phone: '', store: '', instagram: '', tiktok: '', whatsapp: '', facebook: '', snapchat: '' })
  const update = (k, v) => setForm({ ...form, [k]: v })

  const handleSubmit = () => {
    if (!form.email || !form.phone || !form.store) return alert('لازم تعبي الإيميل ورقم الجوال واسم المتجر')
    alert('تم استلام طلبك! بنراجع هويتك / أوراقك ونرد عليك واتساب في 24 ساعة')
  }

  return (
    <div style={{ maxWidth: 650, margin: 'auto', padding: 20 }}>
      <h1>افتح متجرك في قفه 🧺</h1>
      <p>التسجيل ياخذ 3 دقايق - في السعودية والسودان نفس الطريقة</p>

      <div style={{ background: '#fff', padding: 20, borderRadius: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <label><b>1. اختر بلدك</b></label>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setCountry('SA')} style={{ flex: 1, padding: 14, borderRadius: 12, border: country==='SA' ? '2px solid #C9A227' : '1px solid #ddd', background: country==='SA' ? '#FFF8E1' : '#fff', fontWeight: 800, cursor: 'pointer' }}>🇸🇦 السعودية</button>
          <button onClick={() => setCountry('SD')} style={{ flex: 1, padding: 14, borderRadius: 12, border: country==='SD' ? '2px solid #C9A227' : '1px solid #ddd', background: country==='SD' ? '#FFF8E1' : '#fff', fontWeight: 800, cursor: 'pointer' }}>🇸🇩 السودان</button>
        </div>

        <label><b>2. بياناتك - إجباري في البلدين</b></label>
        <input placeholder="📧 إيميلك" onChange={e => update('email', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />
        <input placeholder="📱 رقم جوالك - بيوصلك كود تأكيد" onChange={e => update('phone', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />
        <input placeholder="🏪 اسم المتجر" onChange={e => update('store', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />

        <label><b>3. إثبات هويتك - لازم تختار واحد من الثلاثة</b></label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 12, border: '1px solid #ddd', borderRadius: 10 }}>
            <input type="radio" name="doc" checked={docType==='commercial'} onChange={() => setDocType('commercial')} /> 📄 عندي سجل تجاري
          </label>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 12, border: '1px solid #ddd', borderRadius: 10 }}>
            <input type="radio" name="doc" checked={docType==='freelance'} onChange={() => setDocType('freelance')} /> 🧑‍💼 عندي وثيقة عمل حر
          </label>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 12, border: '1px solid #ddd', borderRadius: 10, background: '#FFF8E1' }}>
            <input type="radio" name="doc" checked={docType==='id'} onChange={() => setDocType('id')} /> 🪪 ما عندي سجل ولا وثيقة - أرفع صورة هويتي
          </label>
        </div>

        {docType === 'commercial' && <div><label>ارفع صورة السجل التجاري</label><input type="file" style={{ width: '100%', padding: 12, border: '1px dashed #C9A227', borderRadius: 10, marginTop: 6 }} /></div>}
        {docType === 'freelance' && <div><label>ارفع صورة وثيقة العمل الحر</label><input type="file" style={{ width: '100%', padding: 12, border: '1px dashed #C9A227', borderRadius: 10, marginTop: 6 }} /></div>}
        {docType === 'id' && <div><label>ارفع صورة هويتك (وجه + ظهر) - إجباري لو ما عندك سجل</label><input type="file" style={{ width: '100%', padding: 12, border: '1px dashed #D32F2F', borderRadius: 10, marginTop: 6 }} /><p style={{ fontSize: 12, color: '#D32F2F', margin: '6px 0 0' }}>⚠️ بدون صورة الهوية ما نقدر نفتح متجرك، عشان نحمي العملاء.</p></div>}

        <p style={{ fontSize: 12, color: '#666', margin: 0 }}>في السعودية والسودان نفس النظام: لو عندك سجل أو وثيقة تاخذ "متجر موثق ✓" مباشرة. لو رفعت هويتك فقط، تاخذ "متجر جديد" وتقدر توثق بعدين.</p>

        <label><b>4. ربط السوشال ميديا</b></label>
        <input placeholder="📸 رابط انستقرام" onChange={e => update('instagram', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />
        <input placeholder="🎵 رابط تيك توك" onChange={e => update('tiktok', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />
        <input placeholder="💬 رقم واتساب الطلبات" onChange={e => update('whatsapp', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />
        <input placeholder="👍 رابط فيسبوك" onChange={e => update('facebook', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />
        <input placeholder="👻 سناب شات" onChange={e => update('snapchat', e.target.value)} style={{ padding: 14, borderRadius: 10, border: '1px solid #ddd' }} />

        <button onClick={handleSubmit} style={{ background: '#C9A227', border: 0, padding: 16, borderRadius: 12, fontWeight: 900, fontSize: 16, cursor: 'pointer' }}>أرسل طلب فتح متجري 🚀</button>
      </div>
    </div>
  )
}
