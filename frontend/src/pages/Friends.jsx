import { motion } from 'framer-motion';
//import { useState } from 'react';
import styles from './Friends.module.css';

import jocker from '../../images/goldyMan2.jpg';


export function Friends() {
  //const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="title">Our Friends</h1>

      {/* Jocker */}
      <div className={styles.member}>
          <img src={jocker} alt="Green Lead" className={styles.memberImage} />
    
          <div className={styles.memberInfo}>
            <h2 className={styles.memberName}>Joker Guitars</h2>
    
            <div className={styles.memberRoleRow}>
              <a href='https://jokerguitars.ru' target='_blank' className={styles.memberRole}>https://jokerguitars.ru</a>
            </div>
    
            
    
            <p className={`${styles.memberText} ${styles.open}`}>
              Every guitarist walks a thorny path toward their instrument — stepping, stumbling, cursing, and doubting. And we’ve walked ours and met our heroes: Green Lead and Goldy Man, the Joker brothers!
              <br />
              <br />
              If you’re still on that winding trail toward the light of pure notes and velvet riffs, here’s our advice: take one of the guitars from the Joker family as your companion, and may you be happy together until the Lord separates you! Gorgeous custom instruments from Russia: premium electronics, bespoke professional design, hand-selected wood. And the result — a deep, rich low-end timbre and angelically singing solos. Made with love — that’s why we love them with all our hearts!
            </p>
          </div>
        </div>

    </motion.div>
  );
}