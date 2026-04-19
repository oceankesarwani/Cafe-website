// AI Injection: Importing neural components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AiBaristaPrediction from './components/AiBaristaPrediction';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <MenuSection />
        {/* AI GENERATED SUB-ROUTINE INSERTION */}
        <AiBaristaPrediction />
      </main>
      
      <footer style={{ 
        textAlign: 'center', 
        padding: '3rem 1rem', 
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        marginTop: '2rem'
      }}>
        <h4 style={{ color: 'var(--accent-gold)', marginBottom: '1rem', fontSize: '1.2rem', fontFamily: 'var(--font-serif)'}}>
          Lumina
        </h4>
        <p>123 Midnight Avenue, Coffee City</p>
        <p>Mon-Sun: 6am - 10pm</p>
      </footer>
    </>
  )
}

export default App
