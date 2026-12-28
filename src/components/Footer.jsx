import { ArrowUpRight, Sparkles } from "lucide-react";
import Brand from "./Brand";
import { footerStyles as s } from "../assets/dummyStyles";

const Footer = () => (
  <footer className={s.footer}>
    <div className={s.innerContainer}>
      <div className={s.ctaCard}>
        <div className={s.ctaGlow} />
        <div className={s.ctaContent}>
          <div>
            <p className={s.ctaEyebrow}>
              <Sparkles size={14} /> Your next application starts here
            </p>
            <h2 className={s.ctaTitle}>
              Make your strongest experience easy to see.
            </h2>
          </div>
          <a href="#analyser" className={s.ctaButton}>
            Analyse my resume <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className={s.midSection}>
        <div>
          <Brand variant="footer" />
          <p className={s.brandDescription}>
            Clearer resume feedback for the details that matter most in a
            recruiter’s first scan.
          </p>
        </div>
        <div className={s.navLinks}>
          <a className={s.navLink} href="#analyser">
            Resume checker
          </a>
          <a className={s.navLink} href="#how-it-works">
            How it works
          </a>
          <a className={s.navLink} href="#features">
            Features
          </a>
          <a className={s.navLink} href="#top">
            Back to top
          </a>
        </div>
      </div>

      <div className={s.bottomBar}>
        <p>
          © {new Date().getFullYear()} Resumely. Built for clearer applications.
        </p>
        <p>Resume text sent to Google Gemini • No account required</p>
      </div>
    </div>
  </footer>
);

export default Footer;
