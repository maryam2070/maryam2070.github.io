/**
 * pages/about.js — Crispy Android
 *
 * Exports window.renderAbout(container)
 * Called once by main.js when the user first visits the About page.
 * Injects the full About page markup into the #page-about container.
 */

window.renderAbout = function renderAbout(container) {
  container.innerHTML = `

    <!-- ── PROFILE HERO ── -->
    <section class="about-hero">
      <div class="about-avatar-img">
        <img src="auther.jpeg" alt="Maryam — Author of Crispy Android">
      </div>
      <h1>Hey, I'm Maryam —<br>the one behind crispy android</h1>
      <p class="lead">
        Android developer with 2+ years of experience building production-grade apps in Kotlin.
        I work on payment systems, POS solutions, and clean architecture — and this blog is where
        I make things easier for you. I created Crispy Android to share the things I’ve learned the 
        hard way, so you can skip the frustration and skip straight to building great things.
      </p>
    </section>

    <!-- ── ABOUT CONTENT ── -->
    <div class="about-main">

      <section class="about-section">
        <h2>By the numbers</h2>
        <div class="stat-row">
          <div class="stat-box">
            <div class="stat-num">1</div>
            <div class="stat-label">Articles published</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">2026</div>
            <div class="stat-label">Blog started</div>
          </div>
        </div>
      </section>

      <section class="about-section">
        <h2>Find me online</h2>
        <div class="social-links">

          <a href="https://github.com/maryam2070"
             class="social-link"
             target="_blank" rel="noopener noreferrer">
            <div class="social-icon" style="background:#E6F1FB;" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61
                         c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77
                         5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0
                         C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77
                         a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7
                         A3.37 3.37 0 009 18.13V22"
                      stroke="#185FA5" stroke-width="1.5"
                      stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div>
              <div class="social-link-text">GitHub</div>
              <div class="social-link-sub">@maryam2070</div>
            </div>
            <span class="social-link-arrow" aria-hidden="true">↗</span>
          </a>

          <a href="https://www.linkedin.com/in/maryam-amr-943a10201/"
             class="social-link"
             target="_blank" rel="noopener noreferrer">
            <div class="social-icon" style="background:#E6F1FB;" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="4"
                      stroke="#185FA5" stroke-width="1.5" fill="none"/>
                <path d="M7 10v7M7 7v.5M11 17v-4c0-1.1.9-2 2-2s2 .9 2 2v4M11 10v7"
                      stroke="#185FA5" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </div>
            <div>
              <div class="social-link-text">LinkedIn</div>
              <div class="social-link-sub">Maryam Amr</div>
            </div>
            <span class="social-link-arrow" aria-hidden="true">↗</span>
          </a>

        </div>
      </section>

      <!-- Footer -->
      <footer class="footer-bar">
        <p>© 2026 crispy android</p>
        <nav class="footer-links" aria-label="Social links">
          <a href="https://www.linkedin.com/in/maryam-amr-943a10201/"
             target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/maryam2070"
             target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#">RSS</a>
        </nav>
      </footer>

    </div>
  `;
};
