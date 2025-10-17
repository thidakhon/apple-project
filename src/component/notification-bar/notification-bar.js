 class InlineBanner extends HTMLElement {
  static get observedAttributes() {
    return ["link-href", "link-text", "icon-src", "icon-alt", "message"];
  }

  constructor() {
    super();
  }

  attributeChangedCallback() {
    this.render();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const linkHref = this.getAttribute("link-href") || "#";
    const linkText = this.getAttribute("link-text") || "Details";
    const iconSrc = this.getAttribute("icon-src") || "";
    const iconAlt = this.getAttribute("icon-alt") || "";
    const message=this.getAttribute("message") || "Default message";

    this.innerHTML = `
      <div class="inline-banner">
        <div class="inline-banner-container">
          <div class="inline-banner-message">
            <div>${message}</div>
          </div>
          <a class="inline-banner-link" href="${linkHref}">
            <span>${linkText}</span>
            ${iconSrc ? `<img class="inline-banner-icon" src="${iconSrc}" alt="${iconAlt}">` : ""}
          </a>
        </div>
      </div>
    `;
  }
}

customElements.define("inline-banner", InlineBanner);
