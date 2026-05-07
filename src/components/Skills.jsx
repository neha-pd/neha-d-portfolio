import React from 'react';
import styles from './Skills.module.css';

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <div className={styles.skillsContainer}>
          <div className={styles.badgeCenter}>
            <div className={styles.introBadge}>Skills</div>
          </div>

          <h2 className={styles.skillsTitle}>My Expertise</h2>

          <div className={styles.servicesGrid}>
            {/* Product Strategy */}
            <div className={`${styles.serviceCard} fade-in`}>
              <h3 className={styles.serviceTitle}>Product Strategy</h3>
              <p className={styles.serviceDescription}>
                Roadmap Strategy, Backlog Prioritization, Requirement Gathering, User Story Writing, Stakeholder Alignment, API Contract Definition
              </p>
              <p className={styles.serviceTools}>
                <strong>Tools:</strong> Jira, Rally, Radar, Confluence
              </p>
            </div>

            {/* Frontend Engineering */}
            <div className={`${styles.serviceCard} fade-in`}>
              <h3 className={styles.serviceTitle}>Frontend Engineering</h3>
              <p className={styles.serviceDescription}>
                Vue.js 2 & 3, React, JavaScript (ES6+), Frontend Architecture, Component Design, Responsive UI Development
              </p>
              <p className={styles.serviceTools}>
                <strong>Technologies:</strong> Vue.js, React, JavaScript, Node.js, HTML5, CSS3
              </p>
            </div>

            {/* Agile & Leadership */}
            <div className={`${styles.serviceCard} fade-in`}>
              <h3 className={styles.serviceTitle}>Agile & Leadership</h3>
              <p className={styles.serviceDescription}>
                Agile/Scrum, Sprint Planning, Cross-functional Team Mentorship (7+ engineers), Code Review Governance, Agile Ceremony Facilitation
              </p>
              <p className={styles.serviceTools}>
                <strong>Focus:</strong> Process Excellence, Team Development, Quality Standards
              </p>
            </div>

            {/* DevOps & Infrastructure */}
            <div className={`${styles.serviceCard} fade-in`}>
              <h3 className={styles.serviceTitle}>DevOps & Infrastructure</h3>
              <p className={styles.serviceDescription}>
                Git/GitHub, Jenkins, Docker, Kubernetes, CI/CD Pipelines, Performance Optimization, Testing & Debugging
              </p>
              <p className={styles.serviceTools}>
                <strong>Tools:</strong> Jenkins, Docker, Kubernetes, Git, GitHub, Postman
              </p>
            </div>

            {/* Backend Integration */}
            <div className={`${styles.serviceCard} fade-in`}>
              <h3 className={styles.serviceTitle}>Backend Integration</h3>
              <p className={styles.serviceDescription}>
                SQL, REST APIs, Node.js, Backend Collaboration, API Integration, Data Management, Performance Analysis
              </p>
              <p className={styles.serviceTools}>
                <strong>Technologies:</strong> SQL, Node.js, REST APIs, Postman
              </p>
            </div>

            {/* Enterprise Platforms */}
            <div className={`${styles.serviceCard} ${styles.highlightCard} fade-in`}>
              <h3 className={styles.serviceTitle}>Enterprise Platforms</h3>
              <p className={styles.serviceDescription}>
                Apple Enterprise Platforms (Core, VIMS, DMS, Columba), Radar Analytics, Product Ownership, High-Scale Platform Delivery
              </p>
              <p className={styles.serviceTools}>
                <strong>Tools:</strong> Radar, Quip, GitHub Copilot, Apple Developer Tools
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;