import { useState, useEffect } from 'react'
import './App.css'

const projectList = [
  {
    title: 'React Space',
    desc: 'Handy tool belt to create amazing AR components in a React app, with redux integration via middleware.',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'React Infinite Scroll',
    desc: 'A scrollable bottom sheet with virtualization support, native animations at 60 FPS and fully implemented in JS land.',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Photo Gallery',
    desc: 'A one-stop shop for photographers to share and monetize their photos, allowing them to have a second source of income.',
    img: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Event Planner',
    desc: 'A mobile application for leisure seekers to discover unique events and activities in their city with a few taps.',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
]

function App() {
  const [headerVisible, setHeaderVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiry: 'Freelance project proposal',
    message: '',
  })

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setHeaderVisible(false)
      } else {
        setHeaderVisible(true)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const scrollToSection = (id) => {
    const section = document.getElementById(id)
    section?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! Your message has been sent.')
    setFormData({ name: '', email: '', inquiry: 'Freelance project proposal', message: '' })
  }

  return (
    <div className="app">
      <header className={`site-header ${headerVisible ? 'visible' : 'hidden'}`}>
        <div className="header-inner">
          <div className="top-links">
            <a href="mailto:hello@example.com" target="_blank" rel="noreferrer">
              <span className="icon">✉️</span> Email
            </a>
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
              <span className="icon">🐙</span> GitHub
            </a>
            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer">
              <span className="icon">🔗</span> LinkedIn
            </a>
          </div>
          <nav className="header-nav">
            <button type="button" onClick={() => scrollToSection('projects')}>
              Projects
            </button>
            <button type="button" onClick={() => scrollToSection('contact')}>
              Contact Me
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section id="landing" className="landing">
          <div className="landing-card">
            <img
              className="avatar"
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
              alt="Avatar"
            />
            <p className="intro">Hello, I am Pete!</p>
            <h1>A frontend developer specialised in React</h1>
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="section-header">
            <h2>Featured Projects</h2>
          </div>
          <div className="project-grid">
            {projectList.map((project) => (
              <article key={project.title} className="project-card">
                <img src={project.img} alt={project.title} />
                <div className="project-card-body">
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <a href="#contact" onClick={() => scrollToSection('contact')}>
                    See more →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-content">
            <h2>Contact me</h2>
            <form onSubmit={handleSubmit}>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                />
              </label>
              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />
              </label>
              <label>
                Type of enquiry
                <select name="inquiry" value={formData.inquiry} onChange={handleChange}>
                  <option>Freelance project proposal</option>
                  <option>Consultation request</option>
                  <option>General question</option>
                </select>
              </label>
              <label>
                Your message
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message"
                  required
                />
              </label>
              <button type="submit" className="submit-button">
                Submit
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
