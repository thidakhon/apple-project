class BaseButton extends HTMLElement {
  static get observedAttributes() {
    return ["label", "variant", "disabled", "action", "href", "name"];
  }

  constructor() {
    super();
    this.label = "Button";
    this.variant = "primary";
    this.disabled = false;
    this.action = null;
    this.href = null;
    this.name = null;
  }

  connectedCallback() {
    this.render();

    this.addEventListener("click", (event) => {
      if (this.disabled) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (this.action) {
        this.dispatchEvent(
          new CustomEvent("base-button", {
            bubbles: true,
            detail: { action: this.action },
          })
        );
      }
    });
  }

  attributeChangedCallback(name,oldValue, newValue) {
    switch (name) {
      case "label":
        this.label = newValue;
        break;
      case "variant":
        this.variant = newValue || "primary";
        break;
      case "disabled":
        this.disabled = newValue !== null && newValue !== "false";
        break;
      case "action":
        this.action = newValue;
        break;
      case "href":
        this.href = newValue;
        break;
      case "name":
        this.name = newValue;
        break;
    }
    this.render();
  }

  render() {
    const classes = `btn btn-${this.variant} ${this.disabled ? "btn-disabled" : ""}`;
    const nameAttr = this.name ? `name="${this.name}"` : "";

    if (this.href) {
      this.innerHTML = `
        <a href="${this.disabled ? "javascript:void(0)" : this.href}"
           class="${classes}"
           ${this.disabled ? "aria-disabled='true' tabindex='-1'" : ""}
           ${nameAttr}>
          ${this.label}
        </a>
      `;
    } else {
      this.innerHTML = `
        <button class="${classes}" ${this.disabled ? "disabled" : ""} ${nameAttr}>
          ${this.label}
        </button>
      `;
    }
  }
}

customElements.define("base-button", BaseButton);
