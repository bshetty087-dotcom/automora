function Footer() {
  return (
    <footer>
      <div>
        <div>
          <a href="#home">
            Automora
          </a>

          <p>
            Intelligent automation for growing businesses.
          </p>
        </div>

        <div>
          <a href="#services">Services</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#why-us">Why Automora</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div>
        <p>
          © {new Date().getFullYear()} Automora. All rights reserved.
        </p>

        <p>
          AI Automation for a smarter future.
        </p>
      </div>
    </footer>
  );
}

export default Footer;