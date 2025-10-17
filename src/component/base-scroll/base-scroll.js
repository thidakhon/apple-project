class ImageCarousel extends HTMLElement {
  connectedCallback() {
    this.images = this.getAttribute('images')?.split(',').map(s => s.trim()) || [];
    this.mobileImages = this.getAttribute('mobile-images')?.split(',').map(s => s.trim()) || this.images;

    this.onResize = this.onResize.bind(this);
    this.render(this.getCurrentImages());
    window.addEventListener('resize', this.onResize);
  }

  disconnectedCallback() {
    window.removeEventListener('resize', this.onResize);
  }

  getCurrentImages() {
    return window.innerWidth <= 730 ? this.mobileImages : this.images;
  }

  render(imageList) {
    this.innerHTML = `
      <div class="carousel-container">
        <button class="carousel-arrow prev-arrow" aria-label="Previous">&lt;</button>
        <div class="scroll-container">
          <div class="scroll-track">
            ${imageList.map(src => `
              <div class="scroll-item"><img src="${src}" alt="" /></div>
            `).join('')}
          </div>
        </div>
        <button class="carousel-arrow next-arrow" aria-label="Next">&gt;</button>
      </div>
    `;
    this.setupArrows();
  }

  setupArrows() {
    const container = this.querySelector('.scroll-container');
    this.querySelector('.prev-arrow').onclick = () => {
      container.scrollBy({ left: -container.offsetWidth, behavior: 'smooth' });
    };
    this.querySelector('.next-arrow').onclick = () => {
      container.scrollBy({ left: container.offsetWidth, behavior: 'smooth' });
    };
  }

  onResize() {
    const currentImages = this.getCurrentImages();
    const currentRenderedImages = [...this.querySelectorAll('.scroll-item img')].map(img => img.src);
    if (currentRenderedImages.length !== currentImages.length ||
        currentRenderedImages[0] !== new URL(currentImages[0], location.href).href) {
      this.render(currentImages);
    }
  }
}

customElements.define('image-carousel', ImageCarousel);

