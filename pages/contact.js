import Link from 'next/link'

export default function Contact() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0e17',
      fontFamily: 'sans-serif',
      color: 'white',
      padding: '4rem 2rem'
    }}>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#ff6b35', marginBottom: '1rem' }}>
          Contact Me 📬
        </h1>
        <p style={{ color: '#a7a9be', fontSize: '1.1rem' }}>
          Feel free to reach out!
        </p>
      </div>

      <div style={{
        maxWidth: '400px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>

        <a href="mailto:adithiganti07@gmail.com" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          background: '#1a1a2e',
          border: '1.5px solid #2a2a45',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          textDecoration: 'none',
          color: 'white',
          fontSize: '1rem'
        }}>
          <span style={{ fontSize: '1.5rem' }}>📧</span>
          <div>
            <div style={{ color: '#ff6b35', fontWeight: 'bold', marginBottom: '0.2rem' }}>Email</div>
            <div style={{ color: '#a7a9be', fontSize: '0.9rem' }}>adithiganti07@gmail.com</div>
          </div>
        </a>

        <a href="https://github.com/adithiganti07-ui" target="_blank" rel="noreferrer" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          background: '#1a1a2e',
          border: '1.5px solid #2a2a45',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          textDecoration: 'none',
          color: 'white',
          fontSize: '1rem'
        }}>
          <span style={{ fontSize: '1.5rem' }}>🐙</span>
          <div>
            <div style={{ color: '#ff6b35', fontWeight: 'bold', marginBottom: '0.2rem' }}>GitHub</div>
            <div style={{ color: '#a7a9be', fontSize: '0.9rem' }}>github.com/adithiganti07</div>
          </div>
        </a>

        <a href="https://www.linkedin.com/in/adithi-ganti" target="_blank" rel="noreferrer" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          background: '#1a1a2e',
          border: '1.5px solid #2a2a45',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          textDecoration: 'none',
          color: 'white',
          fontSize: '1rem'
        }}>
          <span style={{ fontSize: '1.5rem' }}>💼</span>
          <div>
            <div style={{ color: '#ff6b35', fontWeight: 'bold', marginBottom: '0.2rem' }}>LinkedIn</div>
            <div style={{ color: '#a7a9be', fontSize: '0.9rem' }}>linkedin.com/in/adithi-ganti</div>
          </div>
        </a>

      </div>

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <Link href="/" style={{
          border: '1.5px solid #ff6b35',
          color: '#ff6b35',
          padding: '0.75rem 1.5rem',
          borderRadius: '50px',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}>
          ← Back home
        </Link>
      </div>

    </div>
  )
}
