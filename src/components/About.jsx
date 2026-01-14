import '../styles/About.css'

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="profile-image-container">
            <img 
              src={import.meta.env.BASE_URL + 'images/profile.jpg'}
              alt="Antonino R Balinado Jr." 
              className="profile-image"
              loading="eager"
              onLoad={() => console.log('Profile image loaded successfully')}
              onError={(e) => {
                console.error('Failed to load image from:', e.target.src);
                // Fallback: try without base URL
                if (e.target.src.includes(import.meta.env.BASE_URL)) {
                  e.target.src = '/images/profile.jpg';
                }
              }}
            />
          </div>
          <div className="about-text">
            <h1 className="about-title">Antonino R Balinado Jr.</h1>
            <h2 className="about-subtitle">Backend Developer</h2>
            <p className="about-description">
              I am a dedicated Backend Developer specializing in building robust and scalable web applications 
              using Laravel and modern PHP frameworks. Currently pursuing my Bachelor of Science in Information 
              Technology with a focus on Web and Mobile Application Development (BSIT 4 WMAD), I have a passion 
              for creating efficient server-side solutions that power seamless user experiences.
            </p>
            <p className="about-description">
              My expertise lies in developing RESTful APIs, database design, server-side logic, and integrating 
              third-party services. I enjoy solving complex problems and building applications that are both 
              performant and maintainable. With experience in Laravel and related technologies, I bring a strong 
              foundation in backend development to every project I work on.
            </p>

            <div className="skills-section">
              <h3 className="skills-title">Technical Skills</h3>
              <div className="skills-list">
                <div className="skill-item">
                  <p>Hands-on experience in backend and full-stack development using Laravel, PHP, SQL (MariaDB/MySQL), JavaScript, and modern frontend frameworks including React.js and Vue.js.</p>
                </div>
                <div className="skill-item">
                  <p>Working knowledge of mobile application development using Flutter and Ionic, with experience integrating backend services and APIs.</p>
                </div>
                <div className="skill-item">
                  <p>Familiar with programming languages such as C++, C#, Dart, and SQL, with a solid foundation in object-oriented and procedural programming concepts.</p>
                </div>
                <div className="skill-item">
                  <p>Fundamental understanding of computer networking, including VLANs, subnetting, RIP, OSPF, MAC filtering, and basic DHCP and DNS configuration.</p>
                </div>
                <div className="skill-item">
                  <p>Skilled in technical documentation and data organization using Microsoft Word, Excel, and PowerPoint.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
