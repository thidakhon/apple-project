class BannerComponent extends HTMLElement {
  static get observedAttributes() {
    return [
      "variant",
      "background-mobile",
      "background-desktop",
      "logo-src",
      "heading",
      "paragraph",
      "primary-button-label",
      "primary-button-href",
      "primary-button-variant",
      "secondary-button-label",
      "secondary-button-href",
      "secondary-button-variant"
    ];
  }

  constructor() {
    super();
    this.props = {};
  }

  connectedCallback() {
    this.loadAttributes();
    this.setDefaults();
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    const prop = BannerComponent.toCamelCase(name);
    this.props[prop] = newValue;
    this.setDefaults();
    this.render();
  }

  loadAttributes() {
    BannerComponent.observedAttributes.forEach(attr => {
      const prop = BannerComponent.toCamelCase(attr);
      const val = this.getAttribute(attr);
      if (val !== null) this.props[prop] = val;
    });
  }

  setDefaults() {
    const variant = this.props.variant || "primary";

    const variantDefaults = {
      primary: {
        backgroundMobile: "./src/assets/img/iphone4.jpeg",
        backgroundDesktop: "./src/assets/img/iphone5.jpeg",
        logoSrc: "",
        heading: "Porsche outdoor equipment",
        paragraph: "Gear up for adventure with our outdoor equipment.",
        primaryButtonLabel: "Explore",
        primaryButtonHref: "#explore",
        primaryButtonVariant: "primary",
        secondaryButtonLabel: "Details",
        secondaryButtonHref: "#details",
        secondaryButtonVariant: "secondary",
      },
      secondary: {
        backgroundMobile: "./src/assets/img/iphone4.jpeg",
        backgroundDesktop: "./src/assets/img/iphone5.jpeg",
        logoSrc: "",
        heading: "Secondary headline",
        paragraph: "Explore products in detail.",
        primaryButtonLabel: "Shop Now",
        primaryButtonHref: "#shop",
        primaryButtonVariant: "primary",
        secondaryButtonLabel: "Learn More",
        secondaryButtonHref: "#learn",
        secondaryButtonVariant: "secondary",
      },
      tertiary: {
        backgroundMobile: "./src/assets/img/tertiary-mobile.jpg",
        backgroundDesktop: "./src/assets/img/tertiary-desktop.jpg",
        logoSrc: "",
        heading: "Tertiary headline",
        paragraph: "Lower‑priority action for the user.",
        primaryButtonLabel: "Learn More",
        primaryButtonHref: "#learn",
        primaryButtonVariant: "tertiary",
        secondaryButtonLabel: "Dismiss",
        secondaryButtonHref: "#dismiss",
        secondaryButtonVariant: "secondary",
      },
      quaternary: {
        backgroundMobile: "./src/assets/img/quaternary-mobile.jpg",
        backgroundDesktop: "./src/assets/img/quaternary-desktop.jpg",
        logoSrc: "",
        heading: "Quaternary headline",
        paragraph: "Minimal visual emphasis — subtle and clean.",
        primaryButtonLabel: "Explore",
        primaryButtonHref: "#explore",
        primaryButtonVariant: "quaternary",
        secondaryButtonLabel: "",
        secondaryButtonHref: "",
        secondaryButtonVariant: "",
      },
      fifth: {
        backgroundMobile: "./src/assets/img/fifth-mobile.jpg",
        backgroundDesktop: "./src/assets/img/fifth-desktop.jpg",
        logoSrc: "",
        heading: "Fifth variant headline",
        paragraph: "A unique variant with only one button.",
        primaryButtonLabel: "Discover",
        primaryButtonHref: "#discover",
        primaryButtonVariant: "primary",
        secondaryButtonLabel: null,
        secondaryButtonHref: null,
        secondaryButtonVariant: null,
      }
    };

    const defaults = variantDefaults[variant] || variantDefaults.primary;
    for (const key in defaults) {
      if (!this.props[key] || this.props[key] === "") {
        this.props[key] = defaults[key];
      }
    }
  }

  static toCamelCase(attr) {
    return attr.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }

  render() {
    const {
      variant,
      backgroundMobile,
      backgroundDesktop,
      logoSrc,
      heading,
      paragraph,
      primaryButtonLabel,
      primaryButtonHref,
      primaryButtonVariant,
      secondaryButtonLabel,
      secondaryButtonHref,
      secondaryButtonVariant
    } = this.props;

    this.innerHTML = `
      <div class="banner ${variant}">
        <picture>
          ${backgroundDesktop ? `<source srcset="${backgroundDesktop}" media="(min-width:768px)">` : ""}
          ${backgroundMobile ? `<img src="${backgroundMobile}" alt="Banner background">` : ""}
        </picture>
        <div class="overlay"></div>
        <div class="content">
          ${logoSrc ? `<img src="${logoSrc}" alt="Logo" class="logo">` : ""}
          ${heading ? `<h1>${heading}</h1>` : ""}
          ${paragraph ? `<p>${paragraph}</p>` : ""}
          <div class="button-group">
            ${primaryButtonLabel ? `
              <base-button
                label="${primaryButtonLabel}"
                href="${primaryButtonHref}"
                variant="${primaryButtonVariant}">
              </base-button>` : ""}
            ${
              secondaryButtonLabel && secondaryButtonLabel.trim() !== ""
                ? `
              <base-button
                label="${secondaryButtonLabel}"
                href="${secondaryButtonHref}"
                variant="${secondaryButtonVariant}">
              </base-button>`
                : ""
            }
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define("banner-component", BannerComponent);
