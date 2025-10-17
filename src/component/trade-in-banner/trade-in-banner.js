class TradeInBanner extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    const icon = this.getAttribute('icon') || '';
    const heading = this.getAttribute('heading') || `
      Trade in your <span class="highlight">current</span> device.
    `;

    this.innerHTML = `
      <div class="trade-in-banner">
        <img src="${icon}" alt="Icon" class="trade-in-icon" />
        <h2 class="trade-in-heading">${heading}</h2>
      </div>
    `;
  }
}

customElements.define('trade-in-banner', TradeInBanner);
