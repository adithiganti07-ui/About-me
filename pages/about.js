export default function About() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0e17',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif',
      color: 'white',
      padding: '2rem'
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        color: '#ff6b35',
        marginBottom: '1rem'
      }}>
        About Me
      </h1>

      <p style={{
        fontSize: '1.1rem',
        color: '#a7a9be',
        maxWidth: '500px',
        textAlign: 'center',
        lineHeight: '1.8',
        marginBottom: '2rem'
      }}>
        I'm a developer learning Next.js, React, and web development. 
        I enjoy building things and figuring out how they work.
      </p>

      <a href="/" style={{
        border: '1.5px solid #ff6b35',
        color: '#ff6b35',
        padding: '0.75rem 1.5rem',
        borderRadius: '50px',
        textDecoration: 'none',
        fontWeight: 'bold'
      }}>
        ← Back home
      </a>
    </div>
  )
}