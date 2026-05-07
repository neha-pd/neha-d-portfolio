import React from 'react';
import styles from './Achievements.module.css';

const Achievements = () => {
  const achievements = [
    {
      title: 'Star Award (Capgemini)',
      description: 'Awarded for outstanding performance and lasting contribution to GE account enterprise platforms, showcasing dedication and exceptional technical leadership.',
      icon: 'fas fa-star'
    },
    {
      title: 'iEvolve Certificate (Capgemini)',
      description: 'Recognised for developing a platform-wide reusable modal component adopted across multiple GE project streams, demonstrating innovation in component architecture.',
      icon: 'fas fa-certificate'
    },
    {
      title: '40% Sprint Velocity Improvement',
      description: 'Led process governance and code quality initiatives at Cognizant Apple account, achieving measurable sprint velocity improvement and reducing production bug rates.',
      icon: 'fas fa-tachometer-alt'
    },
    {
      title: '15% Load Time Reduction',
      description: 'Engineered frontend optimizations for GE Aviation NMS/PCM platform through lazy loading, asset compression, and advanced caching strategies.',
      icon: 'fas fa-bolt'
    }
  ];

  return (
    <section id="achievements" className={styles.achievements}>
      <div className="container">
        <div className={styles.achievementsContainer}>
          <div className={styles.badgeCenter}>
            <div className={styles.introBadge}>Achievements</div>
          </div>

          <h2 className={styles.achievementsTitle}>Achievements & Recognition</h2>

          <div className={styles.achievementsGrid}>
            {achievements.map((achievement, index) => (
              <div key={index} className={`${styles.achievementCard} fade-in`}>
                <div className={styles.achievementHeader}>
                  <div className={styles.achievementIcon}>
                    <i className={achievement.icon}></i>
                  </div>
                  <h2 className={styles.achievementTitle}>{achievement.title}</h2>
                </div>
                <p className={styles.achievementDescription}>{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;