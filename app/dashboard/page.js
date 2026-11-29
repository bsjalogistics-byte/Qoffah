'use client'
import { useState } from 'react'

export default function Dashboard() {
  const [tab, setTab] = useState('orders')
  const [products] = useState([
    { id: 1, name: 'عود ملكي', price: 45000, stock: 12, emoji: '🪵', sold: 8 },
    { id: 2, name: 'مسك أبيض', price: 18000, stock: 20, emoji: '🧴', sold: 15 },
  ])
  const [orders] = useState([
    { id: 'Q-1023', customer: 'أحمد - الرياض', product: 'عود ملكي', total: 45000, status: 'قيد التجهيز', date: 'اليوم' },
    { id: 'Q-1022', customer: 'سارة - جدة', product: 'مسك أبيض', total: 18000, status: 'تم الشحن', date: 'أمس' },
    { id: 'Q-1021', customer: 'محمد - الخرطوم', product: 'عطر سوداني', total: 32000, status: 'تم التوصيل', date: 'أمس' },
  ])
  const [invoices] = useState([
    { id: 'INV-101', amount: 45000, fee: 0, net: 45000, date: '28 نوفمبر', status: 'مدفوع' },
    { id: 'INV-100', amount: 50000, fee: 0, net: 50000, date: '25 نوفمبر', status: 'مدفوع' },
  ])

  return (
    <div style={{ maxWidth: 1000, margin: 'auto', padding: 16 }}>
      <div style={{ background: '#111', color: '#fff', borderRadius: 20, padding: 20 }}>
        <h1 style={{ margin: 0 }}>لوحة تحكم عبير العود 🧺</h1>
        <p style={{ color: '#C9A227' }}>أهلا بك يا يوسف - متجر موثق ✓</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ background: '#222', padding: 14, borderRadius: 12, flex: 1, minWidth: 120 }}><div style={{ fontSize: 12 }}>مبيعات اليوم</div><b style={{ fontSize: 20 }}>95,000 ج.س</b></div>
          <div style={{ background: '#222', padding: 14, borderRadius: 12, flex: 1, minWidth: 120 }}><div style={{ fontSize: 12 }}>طلباتي</div><b style={{ fontSize: 20 }}>{orders.length} طلب</b></div>
          <div style={{ background: '#222', padding: 14, borderRadius: 12, flex: 1, minWidth: 120 }}><div style={{ fontSize: 12 }}>منتجاتي</div><b style={{ fontSize: 20 }}>{products.length} منتج</b></div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, margin: '16px 0', overflow: 'auto' }}>
        {[{ k: 'orders', l: '📦 طلباتي' }, { k: 'products', l: '🛍️ منتجاتي' }, { k: 'invoices', l: '🧾 فواتيري' }, { k: 'shipping', l: '🚚 شركة الشحن' }].map(t => (
          <button key={t.k} onClick={() => setTab(t.k)} style={{ background: tab === t.k ? '#C9A227' : '#fff', padding: '10px 18px', borderRadius: 999, border: '1px solid #eee', fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' }}>{t.l}</button>
        ))}
      </div>

      {tab === 'orders' && <div>{orders.map(o => (
        <div key={o.id} style={{ background: '#fff', padding: 16, borderRadius: 16, marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div><b>{o.id} - {o.product}</b><div style={{ fontSize: 13, color: '#666' }}>{o.customer} • {o.date}</div></div>
          <div style={{ textAlign: 'left' }}><b>{o.total} ج.س</b><div style={{ background: o.status === 'تم التوصيل' ? '#E8F5E9' : o.status === 'تم الشحن' ? '#FFF3E0' : '#E3F2FD', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 800 }}>{o.status}</div></div>
        </div>
      ))}</div>}

      {tab === 'products' && <div>{products.map(p => (
        <div key={p.id} style={{ background: '#fff', padding: 16, borderRadius: 16, marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><span style={{ fontSize: 36 }}>{p.emoji}</span><div><b>{p.name}</b><div style={{ fontSize: 13, color: '#666' }}>تم بيع {p.sold} • المتبقي {p.stock}</div></div></div>
          <div><b>{p.price} ج.س</b><div style={{ display: 'flex', gap: 6, marginTop: 6 }}><button style={{ background: '#111', color: '#fff', border: 0, padding: '6px 12px', borderRadius: 8, cursor: 'pointer' }}>تعديل</button><button style={{ background: '#FEE', border: 0, padding: '6px 12px', borderRadius: 8, cursor: 'pointer' }}>حذف</button></div></div>
        </div>
      ))}
        <button style={{ width: '100%', background: '#C9A227', padding: 14, border: 0, borderRadius: 12, fontWeight: 900, cursor: 'pointer' }}>+ أضف منتج جديد</button>
      </div>}

      {tab === 'invoices' && <div>{invoices.map(i => (
        <div key={i.id} style={{ background: '#fff', padding: 16, borderRadius: 16, marginBottom: 10, display: 'flex', justifyContent: 'space-between' }}>
          <div><b>{i.id}</b><div style={{ fontSize: 13, color: '#666' }}>{i.date} • عمولة قفه: {i.fee} (مجاني أول شهر)</div></div>
          <div style={{ textAlign: 'left' }}><b>{i.net} ج.س</b><div style={{ color: 'green', fontWeight: 800 }}>{i.status} ✓</div></div>
        </div>
      ))}</div>}

      {tab === 'shipping' && <div style={{ background: '#fff', padding: 20, borderRadius: 16 }}>
        <h3>🚚 شركة الشحن</h3>
        <p>اختر شركة الشحن اللي تبي تشحن معها:</p>
        {['ارامكس - 35 ر.س / 2-3 أيام', 'سمسا - 28 ر.س / 1-2 يوم', 'زاجل - 22 ر.س / 3-4 أيام', 'شحن سوداني داخلي - 5000 ج.س'].map(s => (
          <label key={s} style={{ display: 'block', padding: 14, border: '1px solid #eee', borderRadius: 12, marginBottom: 8 }}><input type="radio" name="ship" /> {s}</label>
        ))}
        <button style={{ width: '100%', background: '#111', color: '#fff', padding: 14, border: 0, borderRadius: 12, fontWeight: 900, marginTop: 10 }}>حفظ شركة الشحن</button>
        <div style={{ marginTop: 16, background: '#F5F5F5', padding: 14, borderRadius: 12 }}><b>تتبع الشحنة Q-1022:</b><div>📦 تم الشحن من المتجر → 🚚 في الطريق إلى جدة → ⏳ التوصيل غداً</div></div>
      </div>}
    </div>
  )
}
