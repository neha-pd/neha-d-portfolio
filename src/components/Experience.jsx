import React from 'react';
import cognizantImage from '../assets/cognizant.png';
import capgeminiImage from '../assets/capgemini.png';
import styles from './Experience.module.css';

function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <div className={styles.experienceContainer}>
          <div className={styles.experienceWrapper}>
            <div className={styles.experienceLeft}>
              <div className={styles.introBadge}>Experience</div>

              <h2 className={styles.experienceTitle}>
                Enterprise-Scale
                Platform
                Leadership
              </h2>
            </div>

            <div className={styles.experienceRight}>
              <div className={styles.companiesGrid}>
                {/* Cognizant */}
                <div className={`${styles.companyCard} fade-in`}>
                  <div className={styles.companyContent}>
                    <img src={cognizantImage} alt="Cognizant" className={styles.companyLogo} />
                    <div className={styles.companyInfo}>
                       <h3 className={styles.companyName}>Cognizant</h3>
                       <p className={styles.companyRole}>Sr. Technical Product Associate (Product & Engineering Lead)</p>
                       <p className={styles.companyDuration}>November 2021 – Present</p>
                       <p className={styles.companyDescription}>
                         Led product strategy and technical roadmaps for 3 enterprise Apple platforms. Directed UI engineering and feature delivery for Apple's global advisor support platform (Core). Bridged technical architecture with business requirements, achieving 40% sprint velocity improvement while mentoring 7+ engineers.
                       </p>
                    </div>
                  </div>
                </div>

                {/* Capgemini */}
                <div className={`${styles.companyCard} fade-in`}>
                  <div className={styles.companyContent}>
                    <img src={capgeminiImage} alt="Capgemini" className={styles.companyLogo} />
                    <div className={styles.companyInfo}>
                       <h3 className={styles.companyName}>Capgemini</h3>
                       <p className={styles.companyRole}>Sr Analyst — Frontend Engineer</p>
                       <p className={styles.companyDuration}>July 2018 – October 2021</p>
                       <p className={styles.companyDescription}>
                         Engineered frontend features for GE Aviation's NMS/PCM platform, achieving 15% reduction in load times. Served as Technical Lead mentoring junior engineers, driving CI/CD pipelines and introducing Agile ceremonies to reduce deployment friction and defect rates.
                       </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;