class InfiniteCarousel extends HTMLElement {
  connectedCallback() {
    const imgs = this.getAttribute('images')?.split(',').map(s => s.trim()) || [];
    this.innerHTML = `
      <div class="infinite-carousel">
        <div class="track"></div>
      </div>`;
    const track = this.querySelector('.track');
    imgs.forEach(src => track.appendChild(this._createItem(src)));
    imgs.forEach(src => track.appendChild(this._createItem(src)));
    this._startAutoScroll(track);
  }

  _createItem(src) {
    const div = document.createElement('div');
    div.className = 'item';
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    div.appendChild(img);
    return div;
  }

  _startAutoScroll(track) {
    const speed = parseFloat(this.getAttribute('speed')) || 30;
    track.style.animation = `infinite-scroll ${speed}s linear infinite`;
    const container = this.querySelector('.infinite-carousel');
    ['mouseenter', 'touchstart'].forEach(e => container.addEventListener(e, () => {
      track.style.animationPlayState = 'paused';
    }));
    ['mouseleave', 'touchend'].forEach(e => container.addEventListener(e, () => {
      track.style.animationPlayState = 'running';
    }));
  }
}

customElements.define('infinite-carousel', InfiniteCarousel);
