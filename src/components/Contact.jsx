import '../styles/Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Feel free to reach out for collaborations or opportunities</p>
        
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div className="contact-details">
              <h3>Email</h3>
              <a href="mailto:antoninobalinado756@gmail.com">antoninobalinado756@gmail.com</a>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon">📱</div>
            <div className="contact-details">
              <h3>Phone</h3>
              <a href="tel:09391142105">09391142105</a>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon">📘</div>
            <div className="contact-details">
              <h3>Facebook</h3>
              <a href="https://www.facebook.com/ninobalinadojr/" target="_blank" rel="noopener noreferrer">ninobalinadojr</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
