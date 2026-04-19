/**
 * pages/home.js — Crispy Android
 *
 * Exports window.renderHome(container)
 * Called once by main.js when the user first visits the home page.
 * Injects the full Home page markup into the #page-home container.
 */

window.renderHome = function renderHome(container) {
  container.innerHTML = `

    <!-- ── HERO ── -->
    <section class="hero">
      <h1>Building better apps,<br>one lesson at a time</h1>
      <p>Welcome to my personal Android dev journal. I'm just here to share how I build things and hopefully make your dev life a little easier.</p>
      <div class="hero-meta">
        <div class="avatar" aria-hidden="true">
          <img src="auther.jpeg" alt="Maryam Amr" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">
        </div>
        <span>Maryam Amr</span>
        <span class="dot" aria-hidden="true">·</span>
        <span>Est. 2026</span>
      </div>
    </section>

    <!-- ── MAIN ── -->
    <main class="main">

      <p class="section-label">Featured post</p>

      <!-- Featured card -->
      <div class="featured-card"
           data-page="article-builder"
           role="button"
           tabindex="0"
           aria-label="Read: The Builder Pattern in Kotlin">
        <div class="featured-thumb">
          <div class="thumb-bg" aria-hidden="true"></div>
          <span class="featured-label">Design Patterns</span>
          <img src="builder2.jpg" alt="Builder Pattern" class="featured-img">
        </div>
        <div class="featured-body">
          <h2>The Builder Pattern in Kotlin — explained with sandwiches</h2>
          <p>When object construction gets complicated, the Builder pattern keeps your code
             clean and flexible. Here's how it works — step by step.</p>
          <div class="featured-meta">
            <span class="tag">Design Patterns</span>
            <span class="tag">Kotlin</span>
            <span class="read-more" aria-hidden="true">Read article →</span>
          </div>
        </div>
      </div>

      <p class="section-label">Latest posts</p>

      <!-- Post grid -->
      <div class="grid">

        <!-- Builder Pattern (Matches Featured) -->
        <a class="card"
           data-page="article-builder"
           aria-label="Read: The Builder Pattern in Kotlin">
          <div class="card-thumb" aria-hidden="true">
            <img src="builder2.jpg" alt="Builder Pattern Thumbnail">
          </div>
          <div class="card-body">
            <h3>The Builder Pattern in Kotlin</h3>
            <p>When object construction gets complicated, the Builder pattern keeps your code clean and flexible.</p>
            <div class="card-footer">
              <span class="tag tag-pattern">Design Patterns</span>
              <span class="card-time">Apr 2026</span>
            </div>
          </div>
        </a>

      </div><!-- /.grid -->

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

    </main>
  `;
};
