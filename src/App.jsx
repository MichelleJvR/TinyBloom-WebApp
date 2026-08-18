import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const features = [
    ["🐾", "Animals", "Learn animal names with playful visual activities."],
    ["🎨", "Colours", "Bright colour learning made simple for young learners."],
    ["🔢", "Numbers", "Gentle number practice through fun learning moments."],
    ["🧠", "Memory Games", "Simple matching games that build focus and recall."],
    ["🏆", "Rewards", "Positive badges that keep children motivated."],
    ["👨‍👩‍👧", "Parent Tools", "Designed with parent-friendly guidance and structure."],
  ];

  const steps = [
    ["1", "Choose a category", "Animals, colours, numbers or first words."],
    ["2", "Play and learn", "Children complete simple interactive activities."],
    ["3", "Track progress", "Parents can support gentle daily learning."],
  ];

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span>🌱</span> TinyBloom
        </a>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#how" onClick={closeMenu}>How it works</a>
          <a href="#parents" onClick={closeMenu}>Parents</a>
          <a href="#download" onClick={closeMenu}>Download</a>
          <a href="/privacy_policy.html">Privacy Policy</a>
          <a href="/terms.html">Terms</a>
          <a href="/contact.html">Support</a>
        </nav>

        <button className="menuBtn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "×" : "☰"}
        </button>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="heroText">
            <div className="badge">✨ Early learning for ages 0–6</div>

            <h1>
              Little learners.
              <br />
              <span>Big first steps.</span>
            </h1>

            <p>
              TinyBloom helps children learn animals, colours, numbers and first
              words through playful games, soft visuals, rewards and gentle
              parent-supported progress.
            </p>

            <div className="heroActions">
              <a className="primaryBtn" href="#download">Download App</a>
              <a className="secondaryBtn" href="#features">View Features →</a>
            </div>

            <div className="miniStats">
              <span>✅ Child-friendly</span>
              <span>✅ Parent-focused</span>
              <span>✅ Mobile ready</span>
            </div>
          </div>

          <div className="phoneCard">
            <div className="phoneTop">TinyBloom</div>
            <img src="/images/mascot.png" alt="TinyBloom mascot" />
            <h2>Today’s Bloom</h2>
            <p>Pick a learning activity</p>

            <div className="appTiles">
              <div>🐾 Animals</div>
              <div>🎨 Colours</div>
              <div>🔢 Numbers</div>
              <div>🧩 Games</div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <p className="label">Features</p>
          <h2>A softer way to start learning</h2>

          <div className="grid">
            {features.map(([icon, title, text]) => (
              <article className="card" key={title}>
                <span>{icon}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="section soft">
          <p className="label">How it works</p>
          <h2>Simple enough for little hands</h2>

          <div className="grid steps">
            {steps.map(([num, title, text]) => (
              <article className="card" key={num}>
                <div className="stepNum">{num}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="parents" className="parents">
          <div>
            <p className="label">For parents</p>
            <h2>Built with safety and simplicity in mind.</h2>
            <p>
              TinyBloom is created for families who want a calm, colourful and
              easy learning experience with gentle progress and positive encouragement.
            </p>
          </div>

          <div className="parentBox">
            <h3>Parent-friendly design</h3>
            <ul>
              <li>Parent gate support</li>
              <li>Age-friendly categories</li>
              <li>Gentle learning flow</li>
              <li>Progress and rewards</li>
              <li>No overwhelming screens</li>
            </ul>
          </div>
        </section>

        <section id="download" className="download">
          <p className="label">Download</p>
          <h2>Try TinyBloom on Android</h2>
          <p>
            Download the TinyBloom APK directly while the app is preparing for Google Play.
          </p>

          <a className="downloadBtn" href="/app-debug.apk" download>
            Download TinyBloom APK
          </a>

          <small>Android only • Google Play version coming soon</small>
        </section>

        <section id="support" className="support">
          <p className="label">Support</p>
          <h2>Need help?</h2>
          <p>For questions, support or app information, email:</p>
          <a href="mailto:support.tinybloom@gmail.com">
            support.tinybloom@gmail.com
          </a>
        </section>
      </main>

      <footer>
        <span>© 2026 TinyBloom</span>

        <div className="footerLinks">
          <a href="/privacy_policy.html">Privacy Policy</a>
          <a href="/terms.html">Terms</a>
          <a href="/contact.html">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default App;