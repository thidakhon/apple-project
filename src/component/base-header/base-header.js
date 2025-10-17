
export class BaseHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="apple-header">
        <div class="container">
          <nav class="nav">
            <a href="/index.html" class="nav-logo">
              <img src="/src/assets/icon/apple.svg"" alt="Apple homepage logo" />
            </a>
            <ul class="nav-links">
              <li><a href="/pages/store-page.html">Store</a></li>
              <li><a href="#">Mac</a></li>
              <li><a href="#">iPad</a></li>
              <li><a href="#">iPhone</a></li>
              <li><a href="#">Watch</a></li>
              <li><a href="#">Vision</a></li>
              <li><a href="#">AirPods</a></li>
              <li><a href="#">TV & Home</a></li>
              <li><a href="#">Entertainment</a></li>
              <li><a href="#">Accessories</a></li>
              <li><a href="#">Support</a></li>
            </ul>
            <div class="nav-icons">
              <a href="#"><img src="/src/assets/icon/search.svg" alt="Search icon" /></a>
              <a href="#"><img src="/src/assets/icon/bag.svg" alt="Shopping cart icon" /></a>
              <button id="hamburger-trigger" aria-label="Open menu" class="bar-logo">
                <img src="/src/assets/icon/bar.svg" alt="Menu icon" />
              </button>
            </div>
          </nav>
        </div>
      </header>
    `;
     document.getElementById('hamburger-trigger')?.addEventListener('click', () => {
      document.querySelector('apple-hamburger')?.openMenu();
    });
  }
}

customElements.define('base-header', BaseHeader);
