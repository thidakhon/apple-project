class BigScroll extends HTMLElement {
  connectedCallback() {
    this.images = this.getAttribute('images')?.split(',').map(s => s.trim()) || [];
    this.headings = this.getAttribute('headings')?.split(',').map(s => s.trim()) || [];
    this.paragraphs1 = this.getAttribute('paragraphs1')?.split(',').map(s => s.trim()) || [];
    this.paragraphs2 = this.getAttribute('paragraphs2')?.split(',').map(s => s.trim()) || [];
    this.paragraphs3 = this.getAttribute('paragraphs3')?.split(',').map(s => s.trim()) || [];
    this.colors = this.getAttribute('colors')?.split(',').map(s => s.trim()) || [];

    this.render(this.images, this.headings, this.paragraphs1, this.paragraphs2,this.paragraphs3);

    this.container = this.querySelector('.big-scroll__container');
    this.prevBtn = this.querySelector('.big-scroll__arrow--prev');
    this.nextBtn = this.querySelector('.big-scroll__arrow--next');

    this.prevBtn.type = 'button';
    this.nextBtn.type = 'button';

    this.prevBtn.addEventListener('click', () => {
      this.container.scrollBy({ left: -this.container.clientWidth, behavior: 'smooth' });
    });

    this.nextBtn.addEventListener('click', () => {
      this.container.scrollBy({ left: this.container.clientWidth, behavior: 'smooth' });
    });

    this.updateArrows = this.updateArrows.bind(this);
    this.container.addEventListener('scroll', this.updateArrows);

    this.updateArrows();
  }

  render(imageList, headings = [], paragraphs1 = [], paragraphs2 = [],paragraphs3 = []) {
    this.innerHTML = `
      <div class="big-scroll">
        <button class="big-scroll__arrow big-scroll__arrow--prev" aria-label="Previous">&lt;</button>
        <div class="big-scroll__container">
          ${imageList.map((src, i) => `
            <div class="big-scroll__item">
              <img src="${src}" alt="" />
              <div class="big-scroll__text ${this.colors[i] === 'black' ? 'text-black' : 'text-white'}">
                <p>${paragraphs1[i] || ''}</p>
                <h1>${headings[i] || ''}</h1>
                <p>${paragraphs2[i] || ''}</p>
                <p>${paragraphs3[i] || ''}</p>
              </div>
            </div>
          `).join('')}
        </div>
        <button class="big-scroll__arrow big-scroll__arrow--next" aria-label="Next">&gt;</button>
      </div>
    `;
  }

  updateArrows() {
    const { scrollLeft, scrollWidth, clientWidth } = this.container;
    this.prevBtn.disabled = scrollLeft <= 0;
    this.nextBtn.disabled = scrollLeft + clientWidth >= scrollWidth - 1;
  }
}

customElements.define('big-scroll', BigScroll);
