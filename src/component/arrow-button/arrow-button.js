class ArrowButton extends HTMLElement {
  connectedCallback() {
    const label = this.getAttribute('label') || 'Learn more';
    const icon=this.getAttribute('icon')||'/src/assets/icon/arrow1.svg';
    this.innerHTML = `
      <button class="arrow-button">
        <span>${label}</span>
        <img src="${icon}" alt="Arrow Icon" class="arrow" />
      </button>
    `;
  }
}

customElements.define('arrow-button', ArrowButton);
