import Link from 'next/link'

export default function Home() {
  const projects = [
    {
      name: "Blue Lily Café",
      desc: "Café ordering web app with login, cart and checkout. Users browse menu items and place orders.",
      tech: "Python · Streamlit · MySQL",
      emoji: "☕",
      link: null
    },
    {
      name: "Adulting AI",
      desc: "AI app with two modules — cooking suggestions with cost estimates, and personalized budgeting advice.",
      tech: "Python · Streamlit · Gemini API",
      emoji: "🤖",
      link: null
    },
    {
      name: "Networking Buddy",
      desc: "Helps people network confidently by generating personalized conversation starters based on personality type.",
      tech: "Python · Streamlit · Gemini API",
      emoji: "🤝",
      link: null
    },
    {
      name: "Neural Hive — ML Mondays",
      desc: "A machine learning blog built to document and share ML concepts. Each post breaks down a topic in a beginner-friendly way.",
      tech: "Eleventy · Nunjucks · Markdown · Netlify",
      emoji: "🧠",
      link: "https://adithiganti-neuralhive-mlmondays.netlify.app/"
    }
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0e17',
      fontFamily: 'sans-serif',
      color: 'white',
      padding: '4rem 2rem'
    }}>

      {/* Nav */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <Link href="/about" style={{ color: '#a7a9be', textDecoration: 'none' }}>About</Link>
        <Link href="/contact" style={{ color: '#a7a9be', textDecoration: 'none' }}>Contact</Link>
      </div>

      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', color: '#ff6b35', marginBottom: '1rem' }}>
          Hi, I'm Adithi Ganti 👋
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: '#a7a9be',
          maxWidth: '540px',
          margin: '0 auto 0.75rem',
          lineHeight: '1.7'
        }}>
          First year CS student at PES University EC Campus.
          Proficient in Python, exploring JavaScript and the web.
        </p>
        <p style={{ color: '#ff6b35', fontSize: '0.95rem' }}>
          Python · JavaScript · C · MySQL · Streamlit · Next.js
        </p>
      </div>

      {/* Projects */}
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: '1.5rem',
          color: '#ff6b35',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          Projects
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.25rem'
        }}>
          {projects.map((p, i) => (
            <div key={i} style={{
              background: '#1a1a2e',
              border: '1.5px solid #2a2a45',
              borderRadius: '16px',
              padding: '1.5rem',
              transition: 'border-color 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#ff6b35'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#2a2a45'}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{p.emoji}</div>
              <h3 style={{ color: '#ff6b35', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                {p.name}
              </h3>
              <p style={{ color: '#a7a9be', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1rem' }}>
                {p.desc}
              </p>
              <p style={{
                color: '#3a3a55',
                fontSize: '0.8rem',
                borderTop: '1px solid #2a2a45',
                paddingTop: '0.75rem'
              }}>
                {p.tech}
              </p>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" style={{
                  display: 'inline-block',
                  marginTop: '0.75rem',
                  color: '#ff6b35',
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  border: '1px solid #ff6b35',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '50px'
                }}>
                  Live site →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', marginTop: '4rem', color: '#3a3a55', fontSize: '0.85rem' }}>
        Built with Next.js
      </div>
    </div>
  )
}