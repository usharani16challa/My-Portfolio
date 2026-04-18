import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">
      <img src={profile} alt="Profile" className="profile-img" />

      <h1>Hello, I'm Challa Usharani</h1>
      <p>Web Developer | React Enthusiast | Full Stack Developer |</p>

      <div className="hero-buttons">
        <div className="top-buttons">
          <a
            href="https://linkedin.com/in/challa-usharani-38b945297"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/usharani16challa"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="bottom-button">
          <a href="/resume.pdf" download className="resume-btn">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;