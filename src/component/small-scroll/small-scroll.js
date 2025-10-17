class MyAppSmallScroll extends HTMLElement {
  constructor() {
    super();
    this.images = [];
    this.mobileImages = [];
    this.captions = [];

    this.onResize = this.onResize.bind(this);
    this.onScroll = this.onScroll.bind(this);

    this.resizeObserver = new ResizeObserver(() => {
      this.onResize();
    });
  }

  connectedCallback() {
    this.images = this.getAttribute('images')?.split(',').map(s => s.trim()) || [];
    this.mobileImages = this.getAttribute('mobile-images')?.split(',').map(s => s.trim()) || this.images;
    this.captions = this.getAttribute('captions')?.split(',').map(s => s.trim()) || [];

    this.render(this.getCurrentImages());

    const container = this.querySelector('.myapp-scroll-wrapper');
    if (container) this.resizeObserver.observe(container);

    window.addEventListener('resize', this.onResize);
    window.addEventListener('scroll', this.onScroll);
  }

  disconnectedCallback() {
    this.resizeObserver.disconnect();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('scroll', this.onScroll);
  }

  getCurrentImages() {
    return window.innerWidth <= 730 ? this.mobileImages : this.images;
  }

  render(imageList) {
    this.innerHTML = `
      <div class="myapp-scroll-wrapper">
        <button class="myapp-carousel-arrow myapp-prev-arrow" aria-label="Previous">&lt;</button>
        <div class="myapp-scroll-container">
          <div class="myapp-scroll-track">
            ${imageList.map((src, i) => `
              <div class="myapp-scroll-item">
                <img src="${src}" alt="Carousel Image">
                <p class="myapp-caption">${this.captions[i] || 'No caption'}</p>
              </div>
            `).join('')}
          </div>
        </div>
        <button class="myapp-carousel-arrow myapp-next-arrow" aria-label="Next">&gt;</button>
      </div>
    `;
    this.setupArrows();
  }

  setupArrows() {
    const container = this.querySelector('.myapp-scroll-container');
    this.querySelector('.myapp-prev-arrow').onclick = () =>
      container.scrollBy({ left: -container.offsetWidth, behavior: 'smooth' });
    this.querySelector('.myapp-next-arrow').onclick = () =>
      container.scrollBy({ left: container.offsetWidth, behavior: 'smooth' });
  }

  onResize() {
    const images = this.getCurrentImages();
    const rendered = Array.from(this.querySelectorAll('.myapp-scroll-item img'))
      .map(img => img.src);
    const normalized = images.map(src => new URL(src, location.href).href);

    if (rendered.length !== images.length ||
        rendered.join(',') !== normalized.join(',')) {
      this.render(images);
    }
  }

  onScroll() {
    const pos = window.scrollY;
    const has = this.classList.contains('myapp-small-scroll-active');

    if (pos > 200 && !has) {
      this.classList.add('myapp-small-scroll-active');
    } else if (pos <= 200 && has) {
      this.classList.remove('myapp-small-scroll-active');
    }
  }
}

customElements.define('myapp-small-scroll', MyAppSmallScroll);
