import { useState } from 'react'
import '../styles/Projects.css'

const Projects = () => {
  const [activeTab, setActiveTab] = useState('all')

  const baseUrl = import.meta.env.BASE_URL

  const webProjects = [
    {
      id: 1,
      title: 'Student Attendance Management System',
      description: 'A web-based attendance management system using QR code technology for efficient student tracking and monitoring. Features a comprehensive dashboard with quick actions, real-time statistics, and schedule management.',
      technologies: 'Web Application',
      category: 'web',
      image: `${baseUrl}images/attendance%20web.jpg`
    },
    {
      id: 2,
      title: 'Trabacco',
      description: 'A comprehensive web and mobile-based application featuring geo-mapping technology, integrated AI assistant (Bacco), yield predictions, and real-time monitoring for tobacco production management.',
      technologies: 'Web & Mobile Application',
      category: 'web',
      image: `${baseUrl}images/trabacco%20web.jpg`
    },
    {
      id: 4,
      title: 'PayrollEmp',
      description: 'A web and mobile-based payroll application designed for computing and tracking employees\' payroll efficiently and accurately. Features a modern, user-friendly interface with secure authentication.',
      technologies: 'Web & Mobile Application',
      category: 'web',
      image: `${baseUrl}images/payroll%20web.jpg`
    }
  ]

  const mobileProjects = [
    {
      id: 3,
      title: 'Trabacco',
      description: 'A comprehensive web and mobile-based application featuring geo-mapping technology, integrated AI assistant (Bacco), yield predictions, and real-time monitoring for tobacco production management.',
      technologies: 'Web & Mobile Application',
      category: 'mobile',
      image: `${baseUrl}images/trabacco%20mobile.png`
    },
    {
      id: 4,
      title: 'PayrollEmp',
      description: 'A web and mobile-based payroll application designed for computing and tracking employees\' payroll efficiently and accurately. Features a modern, user-friendly interface with secure authentication.',
      technologies: 'Web & Mobile Application',
      category: 'mobile',
      image: `${baseUrl}images/payroll%20mobile.png`
    }
  ]

  const allProjects = [...webProjects, ...mobileProjects.filter(p => !webProjects.some(wp => wp.id === p.id))]

  const displayProjects = activeTab === 'all' 
    ? allProjects 
    : activeTab === 'web' 
    ? webProjects 
    : mobileProjects

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">A showcase of my recent work in web and mobile development</p>

        <div className="project-tabs">
          <button 
            className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Projects
          </button>
          <button 
            className={`tab-button ${activeTab === 'web' ? 'active' : ''}`}
            onClick={() => setActiveTab('web')}
          >
            Web Applications
          </button>
          <button 
            className={`tab-button ${activeTab === 'mobile' ? 'active' : ''}`}
            onClick={() => setActiveTab('mobile')}
          >
            Mobile Applications
          </button>
        </div>

        <div className="projects-grid">
          {displayProjects.map((project) => (
            <div key={project.id} className={`project-card ${project.category === 'mobile' ? 'mobile-project' : ''}`}>
              <div className="project-image-container">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                  onError={(e) => {
                    console.error('Failed to load project image:', e.target.src);
                    // Fallback: try without base URL
                    if (e.target.src.includes(baseUrl) && baseUrl !== '/') {
                      e.target.src = e.target.src.replace(baseUrl, '/');
                    }
                  }}
                />
                <div className="project-overlay">
                  <span className="project-category">{project.category === 'web' ? 'Web' : 'Mobile'}</span>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-technologies">{project.technologies}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
