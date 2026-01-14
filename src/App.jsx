import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="nav-logo">ARB</h1>
          <ul className="nav-menu">
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <About />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <p>&copy; 2026 Antonino R Balinado Jr. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
