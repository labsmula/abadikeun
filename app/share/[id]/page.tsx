export default async function SharePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const imageUrl = `/api/share/${id}`;

  return (
    <main style={{ minHeight: '100dvh', background: 'linear-gradient(180deg, #ffdff1 0%, #e8fff8 50%, #fff4be 100%)', padding: '16px', fontFamily: '"Nunito", "Avenir Next", sans-serif' }}>
      <div style={{ maxWidth: 480, margin: '0 auto', display: 'grid', gap: 16 }}>
        <div style={{ border: '3px solid #8f73c7', borderRadius: 18, background: '#fff6fc', padding: 16, boxShadow: '5px 5px 0 #b89fe7' }}>
          <div style={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.22em', color: '#4f3b74' }}>Mula Labs</div>
          <h1 style={{ margin: '6px 0 0', fontSize: 26, lineHeight: 1, fontWeight: 900, textTransform: 'uppercase', color: '#3e2a64' }}>Photo Booth</h1>
          <p style={{ margin: '8px 0 0', fontSize: 13, fontWeight: 700, color: '#6d55ad', fontStyle: 'italic' }}>from AI to Dayah — a moment worth keeping ✷</p>
        </div>
        <div style={{ border: '3px solid #8f73c7', borderRadius: 18, background: '#fff', padding: 12, boxShadow: '5px 5px 0 #b89fe7' }}>
          <img src={imageUrl} alt="Shared photobooth result" style={{ width: '100%', display: 'block', borderRadius: 14, border: '2px solid #8f73c7' }} />
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          <a href={imageUrl} download={`booth-${id}.png`} style={{ textAlign: 'center', textDecoration: 'none', color: '#fff', background: '#6d55ad', border: '2px solid #5d428f', borderRadius: 16, padding: '14px 16px', fontWeight: 900, textTransform: 'uppercase', fontSize: 13, boxShadow: '4px 4px 0 #b89fe7', letterSpacing: '0.06em' }}>
            Download Photo
          </a>
          <a href="/" style={{ textAlign: 'center', textDecoration: 'none', color: '#3e2a64', background: '#fff', border: '2px solid #8f73c7', borderRadius: 16, padding: '14px 16px', fontWeight: 900, textTransform: 'uppercase', fontSize: 13, boxShadow: '4px 4px 0 #b89fe7', letterSpacing: '0.06em' }}>
            Make Your Own
          </a>
        </div>
        <footer style={{ padding: '10px 0 2px', textAlign: 'center', fontFamily: '"DM Serif Display", Georgia, serif', fontStyle: 'italic', fontSize: 14, color: '#6d55ad', opacity: 0.96 }}>
          <span>from AI to Dayah — kept in light, held in love 💛</span>
        </footer>
      </div>
    </main>
  );
}
