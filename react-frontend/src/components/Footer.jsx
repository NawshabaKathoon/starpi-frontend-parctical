import { socialLinks } from "../data";

function Footer() {
  return (
    <footer>
      <p>© Copyright <b>EasyFolio</b> All Rights Reserved</p>
      <div className="footer-icons">
        {socialLinks.map((s) => (
          <a key={s.label} href={s.href} aria-label={s.label}>
            <i className={s.icon}></i>
          </a>
        ))}
      </div>
      <p>Designed by <span className="orange">BootstrapMade</span></p>
    </footer>
  );
}

export default Footer;
