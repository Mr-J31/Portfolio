const Footer = () => {
  return (
    <footer id="footer" className="footer light-background">
      <div className="container">
        <div className="copyright text-center">
          <p>
            © <span>Copyright</span>{" "}
            <strong className="px-1 sitename">Jalili</strong>{" "}
            <span>All Rights Reserved</span>
          </p>
        </div>

        <div className="social-links d-flex justify-content-center">
          <a
            href="https://x.com/Mr_Jalili31"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-twitter-x" />
          </a>
          <a
            href="https://t.me/Mr_J3101"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-telegram" />
          </a>
          <a
            href="https://www.linkedin.com/in/merwais-jalili-b2b210270/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-linkedin" />
          </a>
          <a
            href="https://github.com/Mr-J31"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-github" />
          </a>
          <a
            href="https://discord.com/Mr-J31"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-discord" />
          </a>
        </div>

        <div className="credits text-center">
          Designed by <a href="https://github.com/Mr-J31">Merwais Jalili</a>{" "}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
