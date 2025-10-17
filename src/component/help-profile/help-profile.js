export class ProfileHelp extends HTMLElement {
  static get observedAttributes() {
    return ["img-src", "img-alt", "heading", "link-text", "link-href", "icon-src", "icon-alt"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  attributeChangedCallback() {
    this.render();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const imgSrc = this.getAttribute("img-src") || "";
    const imgAlt = this.getAttribute("img-alt") || "";
    const heading = this.getAttribute("heading") || "";
    const linkText = this.getAttribute("link-text") || "";
    const linkHref = this.getAttribute("link-href") || "#";
    const iconSrc = this.getAttribute("icon-src") || "";
    const iconAlt = this.getAttribute("icon-alt") || "";

    this.shadowRoot.innerHTML = `
      <style>
        .profile {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #1d1d1f;
        }
        .profile img {
          object-fit: cover;
          border-radius: 50%;
        }
        .profile-text h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: #1d1d1f;
        }
        .profile-text a {
          display: inline-flex;
          align-items: center;
          font-size: 14px;
          font-weight: 500;
          color: #06c;
          text-decoration: none;
        }
        .profile-text a:hover {
          text-decoration: underline;
        }
          .img-src{
            width: 40px;
            height: 45px;
          }
        .arrow-icon {
         width: 10px;
         height: 10px;
          margin-left: 4px;
          transform: rotate(300deg);
          stroke: #0066cc; 
          filter: brightness(0) saturate(100%) invert(43%) sepia(92%) saturate(600%) hue-rotate(190deg) brightness(100%) contrast(105%);
        }
      </style>
      <div class="profile">
        <img src="${imgSrc}" alt="${imgAlt}"class='img-src'/>
        <div class="profile-text">
          <h3>${heading}</h3>
          <a href="${linkHref}">
            ${linkText}
            <img src="${iconSrc}" alt="${iconAlt}" class="arrow-icon" />
          </a>
        </div>
      </div>
    `;
  }
}

customElements.define("profile-help", ProfileHelp);
