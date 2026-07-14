import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <header>
      <nav>
        <a href="#top" className="name">
          <span className="logo">R</span>Robert Anadu
        </a>
        <div className="links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a
            href="https://github.com/ranadu"
            target="_blank"
            rel="noreferrer"
            className="gh"
          >
            GitHub
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
