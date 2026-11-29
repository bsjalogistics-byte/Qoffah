export default function StorePage({ params }) {
  const store = {
    name: 'عبير العود', country: 'SD', rating: 4.9, followers: '12.4K',
    social: { instagram: 'https://instagram.com/abeer.oud', tiktok: 'https://tiktok.com/@abeer.oud', whatsapp: 'https://wa.me/249912345678', facebook: 'https://facebook.com/abeer.oud', snapchat: 'https://snapchat.com/add/abeer.oud' },
    products: [
      { id: 1, name: 'عود ملكي', price: 45000, emoji: '🪵', currency: 'ج.س' },
      { id: 2, name: 'مسك أبيض', price: 18000, emoji: '🧴', currency: 'ج.س' },
      { id: 3, name: 'عطر سوداني', price: 32000, emoji: '🌸', currency: 'ج.س' },
    ]
  }
  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 16 }}>
      <div style={{ background: '#111', color: '#fff', borderRadius: 20, padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ width: 80, height: 80, background: '#C9A227', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>🌸</div>
        <div><h1 style={{ margin: 0 }}>{store.name} 🇸🇩</h1><div>⭐ {store.rating} • {store.followers} متابع</div><div style={{ fontSize: 12, color: '#C9A227' }}>متجر موثق في قفه ✓</div></div>
      </div>
      <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginTop: 16 }}>
        <h3>تابع المتجر 📱</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <a href={store.social.instagram} target="_blank" style={{ background: '#E1306C', color: '#fff', padding: '12px 18px', borderRadius: 999, textDecoration: 'none', fontWeight: 800 }}>📸 انستقرام</a>
          <a href={store.social.tiktok} target="_blank" style={{ background: '#000', color: '#fff', padding: '12px 18px', borderRadius: 999, textDecoration: 'none', fontWeight: 800 }}>🎵 تيك توك</a>
          <a href={store.social.whatsapp} target="_blank" style={{ background: '#25D366', color: '#fff', padding: '12px 18px', borderRadius: 999, textDecoration: 'none', fontWeight: 800 }}>💬 واتساب</a>
          <a href={store.social.facebook} target="_blank" style={{ background: '#1877F2', color: '#fff', padding: '12px 18px', borderRadius: 999, textDecoration: 'none', fontWeight: 800 }}>👍 فيسبوك</a>
        </div>
      </div>
      <h3>منتجات المتجر</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 12 }}>
        {store.products.map(p => (
          <div key={p.id} style={{ background: '#fff', borderRadius: 16, padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 50 }}>{p.emoji}</div><b>{p.name}</b><div style={{ fontWeight: 900 }}>{p.price} {p.currency}</div>
            <a href={store.social.whatsapp} target="_blank" style={{ display: 'block', background: '#25D366', color: '#fff', padding: 10, borderRadius: 10, textDecoration: 'none', fontWeight: 800 }}>اطلب واتساب 💬</a>
          </div>
        ))}
      </div>
    </div>
  )
}
