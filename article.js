/**
 * pages/article.js — Crispy Android
 *
 * Exports window.renderArticleBuilder(container)
 * Called once by main.js when the user first visits the article page.
 * Injects the full Builder Pattern article into #page-article-builder.
 *
 * Helper functions are scoped locally so they don't pollute the global
 * namespace. Only the render function is exported.
 */

(function () {
  'use strict';

  /* ── SVG helpers ──────────────────────────────────────────── */

  /** Down-arrow SVG used in the pattern diagram */
  function arrowDown() {
    return `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 5v14M8 15l4 4 4-4"
              stroke="var(--text-muted)" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }

  /** GitHub icon SVG */
  function githubIcon() {
    return `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61
                 c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77
                 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0
                 C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77
                 a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7
                 A3.37 3.37 0 009 18.13V22"
              stroke="currentColor" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }


  /* ── Code block builder ───────────────────────────────────── */

  /**
   * Wrap a pre-highlighted HTML string in a .code-block container.
   * @param {string} innerHtml - pre-formatted HTML with <span class="c-*"> tokens
   * @returns {string}
   */
  function codeBlock(innerHtml) {
    return `<div class="code-block"><pre>${innerHtml}</pre></div>`;
  }


  /* ── Concept grid cards ───────────────────────────────────── */

  /**
   * @param {{ letter:string, bg:string, color:string,
   *           label:string, desc:string }} opts
   */
  function conceptCard({ letter, bg, color, label, desc }) {
    return `
      <div class="concept-card">
        <div class="concept-icon" style="background:${bg}; color:${color};">${letter}</div>
        <div class="concept-label">${label}</div>
        <div class="concept-desc">${desc}</div>
      </div>`;
  }


  /* ── Render ───────────────────────────────────────────────── */

  window.renderArticleBuilder = function renderArticleBuilder(container) {
    container.innerHTML = `
    <article>

      <!-- ── ARTICLE HEADER ── -->
      <header class="article-header">
        <div class="article-header-inner">

          <div style="display:flex; align-items:center; gap:8px; margin-bottom:1.25rem;">
            <button class="back-btn" data-page="home">← Back</button>
          </div>

          <div class="article-tag-row">
            <span class="hero-tag">Design Patterns</span>
          </div>

          <h1 class="article-title">
            The Builder Pattern in Kotlin — explained with sandwiches
          </h1>
          <p class="article-subtitle">
            When object construction gets complicated, the Builder pattern keeps your code clean,
            readable, and flexible. Here's how it works — step by step.
          </p>

          <div class="article-meta-row">
            <div class="article-author">
              <div class="article-avatar" aria-hidden="true">MA</div>
              <div>
                <div class="article-author-name">Maryam Amr</div>
                <div class="article-author-date">April 2026 · 8 min read</div>
              </div>
            </div>
            <div class="article-meta-tags">
              <span class="tag">Kotlin</span>
              <span class="tag">Design Patterns</span>
            </div>
          </div>

        </div>
      </header>

      <!-- ── ARTICLE BODY ── -->
      <div class="article-wrap">

        <!-- Hero image (SVG illustration) -->
        <div class="article-hero-image">
          <div class="article-hero-image-inner" aria-hidden="true">
            <svg width="64" height="64" viewBox="0 0 24 24"
                 fill="none" stroke="var(--accent)" stroke-width="1.5">
              <rect x="4" y="8" width="16" height="12" rx="2" fill="none"/>
              <path d="M8 8V6c0-2 2-3 4-3s4 1 4 3v2" fill="none"/>
              <circle cx="9"  cy="14" r="1" fill="currentColor"/>
              <circle cx="15" cy="14" r="1" fill="currentColor"/>
            </svg>
          </div>
        </div>

        <div class="article-body">

          <h2>The problem</h2>
          <p>
            Imagine you're building a sandwich app. A sandwich has a bun, a main protein,
            optional cheese, optional sauce, and a list of extras. You could create it with
            a constructor:
          </p>

          ${codeBlock(`<span class="c-comment">// This gets ugly fast</span>
<span class="c-keyword">val</span> sandwich = ChickenSandwich(
    bun     = Bun.WHOLE_WHEAT,
    chicken = FriedChicken.CLASSIC,
    cheese  = Cheese.AMERICAN,
    sauce   = Sauce.MAYO,
    extras  = listOf(Extras.LETTUCE, Extras.TOMATO)
)`)}

          <p>
            That's fine for one sandwich. But what if you have 10 optional fields? What if
            some combinations are invalid? What if you want to pre-define a "Classic" or a
            "Spicy" recipe and reuse it? Your constructor becomes a mess of nulls and defaults.
          </p>
          <p>That's exactly the problem the <strong>Builder pattern</strong> solves.</p>

          <h2>What is the Builder pattern?</h2>
          <p>
            The Builder pattern separates the <em>construction</em> of a complex object from
            its <em>representation</em>. Instead of one giant constructor call, you build the
            object step by step — only setting what you need — and call <code>build()</code>
            at the end to get the final product.
          </p>
          <p>There are four players in this pattern:</p>

          <div class="concept-grid">
            ${conceptCard({
              letter: 'P',
              bg: 'var(--purple-50)', color: 'var(--purple-800)',
              label: 'Product',
              desc:  'The complex object being built. In our case: <code>ChickenSandwich</code>.',
            })}
            ${conceptCard({
              letter: 'B',
              bg: 'var(--teal-50)', color: 'var(--teal-700)',
              label: 'Builder',
              desc:  'An interface declaring the build steps — <code>bun()</code>, <code>sauce()</code>, <code>build()</code>, etc.',
            })}
            ${conceptCard({
              letter: 'CB',
              bg: 'var(--coral-50)', color: 'var(--coral-700)',
              label: 'Concrete Builder',
              desc:  'The real implementation — holds state and produces the final object.',
            })}
            ${conceptCard({
              letter: 'D',
              bg: 'var(--blue-50)', color: 'var(--blue-700)',
              label: 'Director',
              desc:  'Knows the <em>recipe</em> — orchestrates steps to produce a specific variant.',
            })}
          </div>

          <h2>How they interact</h2>
          <p>Here's how the four roles talk to each other at runtime:</p>

          <div class="builder-diagram" role="img" aria-label="Builder Pattern interaction diagram">
            <svg width="100%" viewBox="0 0 680 660" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="bp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M2 1L8 5L2 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </marker>
              </defs>

              <!-- ── Client ── -->
              <g class="bd-node">
                <rect x="260" y="24" width="160" height="52" rx="8" class="bd-box bd-client"/>
                <text x="340" y="44" class="bd-title" text-anchor="middle" dominant-baseline="central">Client</text>
                <text x="340" y="64" class="bd-sub" text-anchor="middle" dominant-baseline="central">creates builder &amp; director</text>
              </g>

              <!-- Client → Director -->
              <line x1="300" y1="76" x2="192" y2="172" class="bd-line bd-dashed" marker-end="url(#bp-arrow)"/>
              <text x="218" y="122" class="bd-label" text-anchor="middle">creates</text>

              <!-- Client → ConcreteBuilder -->
              <line x1="382" y1="76" x2="490" y2="172" class="bd-line bd-dashed" marker-end="url(#bp-arrow)"/>
              <text x="462" y="122" class="bd-label" text-anchor="middle">creates</text>

              <!-- ── Director ── -->
              <g class="bd-node">
                <rect x="52" y="172" width="236" height="74" rx="8" class="bd-box bd-director"/>
                <text x="170" y="193" class="bd-title bd-purple" text-anchor="middle" dominant-baseline="central">ChickenSandwichDirector</text>
                <text x="170" y="212" class="bd-sub" text-anchor="middle" dominant-baseline="central">- builder: ChickenSandwichBuilder</text>
                <text x="170" y="230" class="bd-sub" text-anchor="middle" dominant-baseline="central">+ make(type): ChickenSandwich</text>
              </g>

              <!-- Director → Builder interface (uses) -->
              <line x1="288" y1="210" x2="392" y2="222" class="bd-line" marker-end="url(#bp-arrow)"/>
              <text x="340" y="208" class="bd-label" text-anchor="middle">uses</text>

              <!-- ── Builder interface ── -->
              <g class="bd-node">
                <rect x="392" y="172" width="236" height="108" rx="8" class="bd-box bd-builder"/>
                <text x="510" y="192" class="bd-stereo" text-anchor="middle" dominant-baseline="central">«interface»</text>
                <text x="510" y="210" class="bd-title bd-teal" text-anchor="middle" dominant-baseline="central">ChickenSandwichBuilder</text>
                <line x1="392" y1="222" x2="628" y2="222" class="bd-divider"/>
                <text x="510" y="237" class="bd-sub" text-anchor="middle" dominant-baseline="central">+ reset(): CSBuilder</text>
                <text x="510" y="254" class="bd-sub" text-anchor="middle" dominant-baseline="central">+ bun(b: Bun): CSBuilder</text>
                <text x="510" y="271" class="bd-sub" text-anchor="middle" dominant-baseline="central">+ build(): ChickenSandwich</text>
              </g>

              <!-- Director callout -->
              <rect x="54" y="264" width="232" height="70" rx="6" class="bd-callout"/>
              <text x="68" y="282" class="bd-code" dominant-baseline="central">builder.reset()</text>
              <text x="68" y="298" class="bd-code" dominant-baseline="central">builder.bun(…).chicken(…)</text>
              <text x="68" y="314" class="bd-code" dominant-baseline="central">return builder.build()</text>
              <text x="278" y="270" class="bd-label" text-anchor="end" dominant-baseline="central">inside make()</text>

              <!-- ConcreteBuilder implements Builder (dashed inheritance) -->
              <line x1="510" y1="432" x2="510" y2="282" class="bd-line bd-dashed" marker-end="url(#bp-arrow)"/>
              <text x="538" y="358" class="bd-label" dominant-baseline="central">implements</text>

              <!-- ── Concrete Builder ── -->
              <g class="bd-node">
                <rect x="392" y="432" width="236" height="122" rx="8" class="bd-box bd-concrete"/>
                <text x="510" y="452" class="bd-title bd-coral" text-anchor="middle" dominant-baseline="central">DefaultChickenSandwichBuilder</text>
                <line x1="392" y1="464" x2="628" y2="464" class="bd-divider"/>
                <text x="510" y="480" class="bd-sub" text-anchor="middle" dominant-baseline="central">- bun: Bun?</text>
                <text x="510" y="496" class="bd-sub" text-anchor="middle" dominant-baseline="central">- chicken: FriedChicken?</text>
                <line x1="392" y1="508" x2="628" y2="508" class="bd-divider"/>
                <text x="510" y="524" class="bd-sub" text-anchor="middle" dominant-baseline="central">+ reset() = apply { … }</text>
                <text x="510" y="540" class="bd-sub" text-anchor="middle" dominant-baseline="central">+ build(): ChickenSandwich</text>
              </g>

              <!-- ConcreteBuilder → Product -->
              <line x1="392" y1="550" x2="264" y2="604" class="bd-line" marker-end="url(#bp-arrow)"/>
              <text x="302" y="572" class="bd-label" text-anchor="middle">produces</text>

              <!-- Product callout -->
              <rect x="54" y="352" width="226" height="52" rx="6" class="bd-callout"/>
              <text x="68" y="370" class="bd-code" dominant-baseline="central">return ChickenSandwich(</text>
              <text x="68" y="388" class="bd-code" dominant-baseline="central">  bun, chicken, …)</text>
              <text x="272" y="358" class="bd-label" text-anchor="end" dominant-baseline="central">build() returns</text>
              <line x1="168" y1="404" x2="168" y2="600" class="bd-leader"/>

              <!-- ── Product ── -->
              <g class="bd-node">
                <rect x="88" y="600" width="216" height="52" rx="8" class="bd-box bd-product"/>
                <text x="196" y="620" class="bd-title bd-blue" text-anchor="middle" dominant-baseline="central">ChickenSandwich</text>
                <text x="196" y="639" class="bd-sub" text-anchor="middle" dominant-baseline="central">bun, chicken, cheese?, sauce?</text>
              </g>
            </svg>
          </div>

          <h2>Step 1 — The Product</h2>
          <p>
            First we define what we're building. Both sandwich types implement a
            <code>Product</code> marker interface so the builder system is generic:
          </p>

          ${codeBlock(`<span class="c-keyword">interface</span> <span class="c-type">Product</span>

<span class="c-keyword">data class</span> <span class="c-type">ChickenSandwich</span>(
    <span class="c-keyword">val</span> bun:     <span class="c-type">Bun</span>,
    <span class="c-keyword">val</span> chicken: <span class="c-type">FriedChicken</span>,
    <span class="c-keyword">val</span> cheese:  <span class="c-type">Cheese</span>? = <span class="c-keyword">null</span>,
    <span class="c-keyword">val</span> sauce:   <span class="c-type">Sauce</span>?  = <span class="c-keyword">null</span>,
    <span class="c-keyword">val</span> extras:  <span class="c-type">List</span>&lt;<span class="c-type">Extras</span>&gt; = emptyList(),
) : <span class="c-type">Product</span>`)}

          <p>
            Notice <code>cheese</code>, <code>sauce</code>, and <code>extras</code> are optional.
            But <code>bun</code> and <code>chicken</code> are required — the builder will
            enforce this at runtime.
          </p>

          <h2>Step 2 — The Builder interface</h2>

          ${codeBlock(`<span class="c-comment">// Generic contract</span>
<span class="c-keyword">interface</span> <span class="c-type">Builder</span>&lt;<span class="c-type">T</span>&gt; {
    <span class="c-keyword">fun</span> <span class="c-fn">build</span>(): <span class="c-type">T</span>
}

<span class="c-comment">// Specific to ChickenSandwich</span>
<span class="c-keyword">interface</span> <span class="c-type">ChickenSandwichBuilder</span> : <span class="c-type">Builder</span>&lt;<span class="c-type">ChickenSandwich</span>&gt; {
    <span class="c-keyword">fun</span> <span class="c-fn">reset</span>():                              <span class="c-type">ChickenSandwichBuilder</span>
    <span class="c-keyword">fun</span> <span class="c-fn">bun</span>(bun: <span class="c-type">Bun</span>):                       <span class="c-type">ChickenSandwichBuilder</span>
    <span class="c-keyword">fun</span> <span class="c-fn">chicken</span>(chicken: <span class="c-type">FriedChicken</span>):      <span class="c-type">ChickenSandwichBuilder</span>
    <span class="c-keyword">fun</span> <span class="c-fn">cheese</span>(cheese: <span class="c-type">Cheese</span>):             <span class="c-type">ChickenSandwichBuilder</span>
    <span class="c-keyword">fun</span> <span class="c-fn">sauce</span>(sauce: <span class="c-type">Sauce</span>):               <span class="c-type">ChickenSandwichBuilder</span>
    <span class="c-keyword">fun</span> <span class="c-fn">extras</span>(extras: <span class="c-type">List</span>&lt;<span class="c-type">Extras</span>&gt;):      <span class="c-type">ChickenSandwichBuilder</span>
    <span class="c-keyword">fun</span> <span class="c-fn">extras</span>(<span class="c-keyword">vararg</span> extras: <span class="c-type">Extras</span>) = <span class="c-fn">extras</span>(extras.toList())
}`)}

          <p>
            Each method returns <code>ChickenSandwichBuilder</code> — this is what enables
            <strong>method chaining</strong>.
          </p>

          <h2>Step 3 — The Concrete Builder</h2>

          ${codeBlock(`<span class="c-keyword">class</span> <span class="c-type">DefaultChickenSandwichBuilder</span> : <span class="c-type">ChickenSandwichBuilder</span> {
    <span class="c-keyword">private var</span> bun:     <span class="c-type">Bun</span>?           = <span class="c-keyword">null</span>
    <span class="c-keyword">private var</span> chicken: <span class="c-type">FriedChicken</span>? = <span class="c-keyword">null</span>
    <span class="c-keyword">private var</span> cheese:  <span class="c-type">Cheese</span>?        = <span class="c-keyword">null</span>
    <span class="c-keyword">private var</span> sauce:   <span class="c-type">Sauce</span>?         = <span class="c-keyword">null</span>
    <span class="c-keyword">private var</span> extras:  <span class="c-type">List</span>&lt;<span class="c-type">Extras</span>&gt;   = emptyList()

    <span class="c-keyword">override fun</span> <span class="c-fn">reset</span>() = <span class="c-fn">apply</span> {
        bun = <span class="c-keyword">null</span>; chicken = <span class="c-keyword">null</span>; cheese = <span class="c-keyword">null</span>
        sauce = <span class="c-keyword">null</span>; extras = emptyList()
    }

    <span class="c-keyword">override fun</span> <span class="c-fn">bun</span>(bun: <span class="c-type">Bun</span>)                  = <span class="c-fn">apply</span> { <span class="c-keyword">this</span>.bun     = bun     }
    <span class="c-keyword">override fun</span> <span class="c-fn">chicken</span>(chicken: <span class="c-type">FriedChicken</span>) = <span class="c-fn">apply</span> { <span class="c-keyword">this</span>.chicken = chicken }
    <span class="c-keyword">override fun</span> <span class="c-fn">cheese</span>(cheese: <span class="c-type">Cheese</span>)         = <span class="c-fn">apply</span> { <span class="c-keyword">this</span>.cheese  = cheese  }
    <span class="c-keyword">override fun</span> <span class="c-fn">sauce</span>(sauce: <span class="c-type">Sauce</span>)           = <span class="c-fn">apply</span> { <span class="c-keyword">this</span>.sauce   = sauce   }
    <span class="c-keyword">override fun</span> <span class="c-fn">extras</span>(extras: <span class="c-type">List</span>&lt;<span class="c-type">Extras</span>&gt;)  = <span class="c-fn">apply</span> { <span class="c-keyword">this</span>.extras  = extras.toList() }

    <span class="c-keyword">override fun</span> <span class="c-fn">build</span>(): <span class="c-type">ChickenSandwich</span> {
        <span class="c-keyword">val</span> builtBun     = <span class="c-fn">requireNotNull</span>(bun)     { <span class="c-string">"bun is required"</span>     }
        <span class="c-keyword">val</span> builtChicken = <span class="c-fn">requireNotNull</span>(chicken) { <span class="c-string">"chicken is required"</span> }
        <span class="c-keyword">return</span> <span class="c-type">ChickenSandwich</span>(builtBun, builtChicken, cheese, sauce, extras)
    }
}`)}

          <h2>Step 4 — The Director</h2>

          ${codeBlock(`<span class="c-keyword">class</span> <span class="c-type">ChickenSandwichDirector</span>(<span class="c-keyword">private var</span> builder: <span class="c-type">ChickenSandwichBuilder</span>) {

    <span class="c-keyword">fun</span> <span class="c-fn">make</span>(type: <span class="c-type">ChickenSandwichTypes</span>): <span class="c-type">ChickenSandwich</span> {
        builder.<span class="c-fn">reset</span>()
        <span class="c-keyword">when</span> (type) {
            <span class="c-type">ChickenSandwichTypes</span>.SPICY   -&gt; builder
                .<span class="c-fn">bun</span>(<span class="c-type">Bun</span>.JALAPENO_CHEESE)
                .<span class="c-fn">chicken</span>(<span class="c-type">FriedChicken</span>.SPICY)
                .<span class="c-fn">cheese</span>(<span class="c-type">Cheese</span>.PEPPER_JACK)
                .<span class="c-fn">sauce</span>(<span class="c-type">Sauce</span>.SIRACHA)
                .<span class="c-fn">extras</span>(<span class="c-type">Extras</span>.JALAPENOS, <span class="c-type">Extras</span>.PICKLES)

            <span class="c-type">ChickenSandwichTypes</span>.REGULAR -&gt; builder
                .<span class="c-fn">bun</span>(<span class="c-type">Bun</span>.WHOLE_WHEAT)
                .<span class="c-fn">chicken</span>(<span class="c-type">FriedChicken</span>.CLASSIC)
                .<span class="c-fn">cheese</span>(<span class="c-type">Cheese</span>.AMERICAN)
                .<span class="c-fn">sauce</span>(<span class="c-type">Sauce</span>.MAYO)
                .<span class="c-fn">extras</span>(<span class="c-type">Extras</span>.LETTUCE, <span class="c-type">Extras</span>.TOMATO)
        }
        <span class="c-keyword">return</span> builder.<span class="c-fn">build</span>()
    }
}`)}

          <h2>Step 5 — Using it all together</h2>

          ${codeBlock(`<span class="c-keyword">val</span> director      = <span class="c-type">ChickenSandwichDirector</span>(<span class="c-type">DefaultChickenSandwichBuilder</span>())
<span class="c-keyword">val</span> spicySandwich = director.<span class="c-fn">make</span>(<span class="c-type">ChickenSandwichTypes</span>.SPICY)
<span class="c-fn">println</span>(spicySandwich)`)}

          <h2>When should you use the Builder pattern?</h2>

          <div class="callout callout-purple">
            <strong>Use it when:</strong>
            <ul>
              <li>Your object has many optional parameters</li>
              <li>You need different "recipes" that produce similar objects</li>
              <li>You want to validate required fields before constructing</li>
              <li>Construction should be step-by-step and readable</li>
            </ul>
          </div>

          <div class="callout callout-coral">
            <strong>Skip it when:</strong>
            <ul>
              <li>Your object is simple — a data class with a few fields is enough</li>
              <li>Kotlin's named arguments + default values already solve your problem</li>
            </ul>
          </div>

          <div class="github-link">
            <div>
              <div style="font-size:13px; font-weight:500;">Full source code</div>
              <div style="font-size:12px; color:var(--text-muted);">All design pattern examples in one repo</div>
            </div>
            <a href="https://github.com/maryam2070/Design-Patterns"
               target="_blank" rel="noopener noreferrer">
              ${githubIcon()}
              View on GitHub ↗
            </a>
          </div>

          <div class="article-footer-divider"></div>

          <p class="article-closing">
            That's the Builder pattern — four simple roles working together to make complex
            object construction clean and flexible. The sandwich metaphor isn't just cute:
            it maps perfectly onto real Android use cases like building
            <code>Notification</code>, <code>AlertDialog</code>, or <code>OkHttpClient</code>
            — all of which use this exact pattern under the hood.
          </p>

        </div><!-- /.article-body -->
      </div><!-- /.article-wrap -->

    </article>
    `;
  };

}());
