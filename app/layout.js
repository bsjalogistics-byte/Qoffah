export const metadata = { title: 'قفه Qoffah - تسوق من كل المتاجر', description: 'قفه - كل القفف في قفة واحدة' }

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: 'Segoe UI, Tahoma, sans-serif', background: '#FAF8F3' }}>
        <header style={{ background: '#111', color: '#fff', padding: '12px 16px', position: 'sticky', top: 0, zIndex: 20 }}>
          <div style={{ maxWidth: 1200, margin: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 44, height: 44, background: '#C9A227', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>🧺</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1 }}>قفه <span style={{ color: '#C9A227' }}>Qoffah</span></div>
                <div style={{ fontSize: 10, letterSpacing: 2, color: '#C9A227' }}>PREMIUM • E-COMMERCE</div>
              </div>
            </div>
            <div style={{ flex: 1 }} />
            <a href="/register" style={{ background: '#C9A227', color: '#111', textDecoration: 'none', padding: '10px 18px', borderRadius: 999, fontWeight: 800 }}>افتح متجرك</a>
          </div>
        </header>
        {children}
        <footer style={{ background: '#111', color: '#999', textAlign: 'center', padding: 20, marginTop: 30, fontSize: 13 }}>
          © 2026 قفه Qoffah - كل القفف في قفة واحدة 🧺
        </footer>
      </body>
    </html>
  )
}
