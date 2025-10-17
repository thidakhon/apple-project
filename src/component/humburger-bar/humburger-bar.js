class AppleHamburger extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="menu-overlay">


        <div class="menu-container">
          <div class="menu-main">
            <ul class="menu-list">
              <li><button class="submenu-trigger" data-target="store-submenu" aria-haspopup="true" aria-expanded="false">Store</button></li>
              <li><a href="#">Mac</a></li>
              <li><a href="#">iPad</a></li>
              <li><a href="#">iPhone</a></li>
              <li><a href="#">Watch</a></li>
              <li><a href="#">Vision</a></li>
              <li><a href="#">AirPods</a></li>
              <li><a href="#">TV & Home</a></li>
              <li><a href="#">Entertainment</a></li>
              <li><a href="#">Accessories</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>

          <div class="submenu" id="store-submenu" style="display:none;">
            <div class="menu-header">
                <button class="back-button" aria-label="Back to main menu">
                    <img src="/src/assets/icon/arrow1.svg" alt="" class="back-icon" />
                    <span>Back</span>
                </button>
                <button class="close-button" aria-label="Close Menu">✕</button>
            </div>



            
            <ul class="submenu-list1">
              <li><a href="/pages/store-page.html">Shop the Latest</a></li>
              <li><a href="#">Mac</a></li>
              <li><a href="#">iPad</a></li>
              <li><a href="#">iPhone</a></li>
              <li><a href="#">Apple Watch</a></li>
              <li><a href="#">Apple Vision Pro</a></li>
              <li><a href="#">Accessories</a></li>
              <!-- add more submenu items here -->
            </ul>

            <h3>Quick Links</h3>
            <ul class="submenu-list">
              <li><a href="#">Find a Store</a></li>
              <li><a href="#">Order Status</a></li>
              <li><a href="#">Apple Trade In</a></li>
              <li><a href="#">Financing</a></li>
              <li><a href="#">Personal Setup</a></li>
              <li><a href="#">College Student Offer</a></li>
              <!-- add more submenu items here -->
            </ul>

            <h3>Shop Special Stores</h3>
            <ul class="submenu-list">
              <li><a href="#">Certified Refurbished</a></li>
              <li><a href="#">Education</a></li>
              <li><a href="#">Business</a></li>
              <li><a href="#">Veterans and Military</a></li>
              <li><a href="#">Government</a></li>
              <!-- add more submenu items here -->
            </ul>
          </div>
        </div>
      </div>
    `;

    const overlay = this.querySelector('.menu-overlay');
    const closeBtn = this.querySelector('.close-button');
    const menuContainer = this.querySelector('.menu-container');
    const menuMain = this.querySelector('.menu-main');
    const submenus = this.querySelectorAll('.submenu');
    const backBtn = this.querySelector('.back-button');
    const submenuTriggers = this.querySelectorAll('.submenu-trigger');

    closeBtn.addEventListener('click', () => {
      this.closeMenu();
      this.showMainMenu();
    });

    backBtn.addEventListener('click', () => {
      this.showMainMenu();
    });

    submenuTriggers.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        this.showSubmenu(targetId);
        btn.setAttribute('aria-expanded', 'true');
      });
    });
  }

  openMenu() {
    this.querySelector('.menu-overlay').classList.add('show');
    this.showMainMenu();
  }

  closeMenu() {
    this.querySelector('.menu-overlay').classList.remove('show');
  }

  showMainMenu() {
    this.querySelector('.menu-main').style.display = 'block';
    this.querySelectorAll('.submenu').forEach(sm => (sm.style.display = 'none'));
    this.querySelectorAll('.submenu-trigger').forEach(btn => btn.setAttribute('aria-expanded', 'false'));
  }

  showSubmenu(id) {
    this.querySelector('.menu-main').style.display = 'none';
    const submenu = this.querySelector(`#${id}`);
    if (submenu) submenu.style.display = 'block';
  }
}

customElements.define('apple-hamburger', AppleHamburger);
