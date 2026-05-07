import React from 'react';
import aboutNdImage from '../assets/about_nd.jpg';
import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.aboutWrapper}>
          <div className={styles.aboutContent}>
            {/* Left Content */}
            <div className={`${styles.aboutLeft} fade-in`}>
              <div className={styles.introBadge}>About Me</div>

              <h2 className={styles.aboutTitle}>
                Technical Product Manager with Deep Engineering Expertise
              </h2>

              <div className={styles.portfolioLink}>
                <a href="https://neha-pd.github.io/Netfilx-Portfolio/netflix" target="_blank" rel="noopener noreferrer" className={styles.netflixPortfolio}>
                  <i className="fas fa-external-link-alt"></i>
                  Netflix Portfolio
                </a>
              </div>
            </div>

            {/* Right Content */}
            <div className={`${styles.aboutRight} fade-in`}>
              <div className={styles.aboutImage}>
                <img src={aboutNdImage} alt="Neha Desai" className={styles.aboutImg} />
              </div>

              <div className={styles.aboutText}>
                <p className={styles.aboutDescription}>
                  Hi, I'm Neha — a Senior Technical Product Associate with 8+ years of experience delivering enterprise-scale platforms.
                  I've led product strategy and technical execution for Apple's global customer support, facilities intelligence, and TV platforms.
                  My expertise spans bridging technical architecture with business requirements, managing cross-functional teams, and driving measurable impact.
                </p>
                <p className={styles.aboutDescription}>
                  I specialize in API contract definition, product roadmap strategy, stakeholder alignment, and fostering engineering excellence.
                  With a proven track record of 40% sprint velocity improvement and rigorous code quality governance, I'm transitioning into full Technical Product Management
                  to amplify my impact at the intersection of strategy and execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;