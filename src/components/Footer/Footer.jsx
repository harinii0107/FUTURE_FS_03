import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Our Menu' },
  { to: '/about', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
]

const hours = [
  { day: 'Monday – Friday', time: '6:30 AM – 7:00 PM' },
  { day: 'Saturday', time: '7:00 AM – 5:00 PM' },
  { day: 'Sunday', time: '8:00 AM – 3:00 PM' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand */}
            <div className={styles.brandCol}>
              <Link to="/" className={styles.logo}>
                <span className={styles.logoIcon}>🍞</span>
                <span className={styles.logoBrand}>Sweet Hearth Bakery</span>
              </Link>
              <p className={styles.tagline}>
                Baked with love, served with joy. Crafting artisan breads and pastries from scratch every single morning since 2010.
              </p>
              <div className={styles.socials}>
                <a href="https://wa.me/919521453268" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.col}>
              <h3 className={styles.colHeading}>Quick Links</h3>
              <ul className={styles.linkList}>
                {quickLinks.map(link => (
                  <li key={link.to}>
                    <Link to={link.to} className={styles.footerLink}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours */}
            <div className={styles.col}>
              <h3 className={styles.colHeading}>Opening Hours</h3>
              <ul className={styles.hoursList}>
                {hours.map(h => (
                  <li key={h.day} className={styles.hoursItem}>
                    <span className={styles.hoursDay}>{h.day}</span>
                    <span className={styles.hoursTime}>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className={styles.col}>
              <h3 className={styles.colHeading}>Visit Us</h3>
              <address className={styles.address}>
                <p>No. 128, NSR Road,</p>
                <p>Saibaba Colony,</p>
                <p>Coimbatore 641 011</p>
              </address>
              <div className={styles.contactLinks}>
                <a href="tel:+919521453268" className={styles.contactItem}>
                  📞 +91 95214 53268
                </a>
                <a href="mailto:hello@sweethearth.example" className={styles.contactItem}>
                  ✉️ hello@sweethearth.example
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <p className={styles.copyright}>
            © {year} Sweet Hearth Bakery. All rights reserved. Made with ❤️ for the love of good bread.
          </p>
        </div>
      </div>
    </footer>
  )
}
