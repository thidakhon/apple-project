class BaseFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="footer-banner">
        <p>
          1. Available for Qualified Purchasers only. Qualified Purchasers purchasing an eligible Mac/iPad (“Eligible Product”) with eligible AirPods/accessory (“Promotion Product”) from a Qualifying Location through September 30, 2025 will receive Promotion Savings (up to $199, not to exceed the price of the Promotion Product). Customers will be charged for all items in their cart, including the Promotion Product. Only one Promotion Product per Eligible Product per Qualified Purchaser. Offer subject to availability. While supplies last. Additional restrictions apply. View full offer terms here.<br>
          <br>2. Visual intelligence is available in iOS 18.2 or later on iPhone 16, iPhone 16 Plus, iPhone 16 Pro, and iPhone 16 Pro Max; iOS 18.3 or later on iPhone 16e; and iOS 18.4 or later on iPhone 15 Pro and iPhone 15 Pro Max. Apple Intelligence must be on to use visual intelligence.<br>
          <br>3. Hearing Aid and Hearing Test: The Hearing Aid feature has received FDA authorization. The Hearing Test and Hearing Aid features are supported on AirPods Pro 2 with the latest firmware paired with a compatible iPhone or iPad with iOS 18 or iPadOS 18 and later and are intended for people 18 years old or older. The Hearing Aid feature is also supported on a compatible Mac with macOS Sequoia and later. It is intended for people with perceived mild to moderate hearing loss.<br>
          Hearing Protection: The Hearing Protection feature works with AirPods Pro 2 with the latest firmware when paired with a compatible iPhone, iPad, or Mac with iOS 18, iPadOS 18, or macOS Sequoia and later. Feature is only available in the U.S. and Canada. See support.apple.com/120850 for total attenuation and more information. The Hearing Protection feature is not suitable for protection against extremely loud impulse sounds, such as gunfire, fireworks, or jackhammers, or against sustained sounds louder than 110 dBA.
          <br>4. Trade‑in values will vary based on the condition, year, and configuration of your eligible trade‑in device. Not all devices are eligible for credit. You must be at least the age of majority to be eligible to trade in for credit or for an Apple Gift Card. Trade‑in value may be applied toward qualifying new device purchase, or added to an Apple Gift Card. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made. Sales tax may be assessed on full value of a new device purchase. In‑store trade‑in requires presentation of a valid photo ID (local law may require saving this information). Offer may not be available in all stores, and may vary between in‑store and online trade‑in. Some stores may have additional requirements. Apple or its trade‑in partners reserve the right to refuse, cancel, or limit quantity of any trade‑in transaction for any reason. More details are available from Apple’s trade-in partner for trade‑in and recycling of eligible devices. Restrictions and limitations may apply.<br>
          <br>To access and use all Apple Card features and products available only to Apple Card users, you must add Apple Card to Wallet on an iPhone or iPad that supports and has the latest version of iOS or iPadOS. Apple Card is subject to credit approval, available only for qualifying applicants in the United States, and issued by Goldman Sachs Bank USA, Salt Lake City Branch.<br>
          <br>Apple Payments Services LLC, a subsidiary of Apple Inc., is a service provider of Goldman Sachs Bank USA for Apple Card and Savings accounts. Neither Apple Inc. nor Apple Payments Services LLC is a bank.<br>
          <br>If you reside in the U.S. territories, please call Goldman Sachs at 877-255-5923 with questions about Apple Card.<br>
          <br>Learn more about how Apple Card applications are evaluated at support.apple.com/kb/HT209218.<br>
          <br>Apple Intelligence is available in beta on all iPhone 16 models, iPhone 15 Pro, iPhone 15 Pro Max, iPad mini (A17 Pro), and iPad and Mac models with M1 and later, with Siri and device language set to the same supported language, as part of an iOS 18, iPadOS 18, and macOS Sequoia software update. Supported languages include English, French, German, Italian, Portuguese (Brazil), Spanish, Japanese, Korean, and Chinese (Simplified). More languages are coming over the course of the year, including Vietnamese. Some features may not be available in all regions or languages.<br>
          <br>A subscription is required for Apple Arcade, Apple Fitness+, Apple Music, and Apple TV+.<br>
          <br>Features are subject to change. Some features, applications, and services may not be available in all regions or all languages.
        </p>
      </div>
      <footer class="apple-footer">
        <div class="footer-columns">
          <div class="footer-column">
            <h3>Shop and Learn</h3>
            <ul>
              <li><a href="#">Store</a></li>
              <li><a href="#">Mac</a></li>
              <li><a href="#">iPad</a></li>
              <li><a href="#">iPhone</a></li>
              <li><a href="#">Watch</a></li>
              <li><a href="#">Vision</a></li>
              <li><a href="#">AirPods</a></li>
              <li><a href="#">TV & Home</a></li>
              <li><a href="#">AirTag</a></li>
              <li><a href="#">Accessories</a></li>
              <li><a href="#">Gift Cards</a></li>
            </ul>
            <h3>Apple Wallet</h3>
            <ul>
              <li><a href="#">Wallet</a></li>
              <li><a href="#">Apple Card</a></li>
              <li><a href="#">Apple Pay</a></li>
              <li><a href="#">Apple Cash</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h3>Account</h3>
            <ul>
              <li><a href="#">Manage Your Apple Account</a></li>
              <li><a href="#">Apple Store Account</a></li>
              <li><a href="#">iCloud.com</a></li>
            </ul>
            <h3>Entertainment</h3>
            <ul>
              <li><a href="#">Apple One</a></li>
              <li><a href="#">Apple TV+</a></li>
              <li><a href="#">Apple Music</a></li>
              <li><a href="#">Apple Arcade</a></li>
              <li><a href="#">Apple Fitness+</a></li>
              <li><a href="#">Apple News+</a></li>
              <li><a href="#">Apple Podcasts</a></li>
              <li><a href="#">Apple Books</a></li>
              <li><a href="#">App Store</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h3>Apple Store</h3>
            <ul>
              <li><a href="#">Find a Store</a></li>
              <li><a href="#">Genius Bar</a></li>
              <li><a href="#">Today at Apple</a></li>
              <li><a href="#">Group Reservations</a></li>
              <li><a href="#">Apple Camp</a></li>
              <li><a href="#">Apple Store App</a></li>
              <li><a href="#">Certified Refurbished</a></li>
              <li><a href="#">Apple Trade In</a></li>
              <li><a href="#">Financing</a></li>
              <li><a href="#">Carrier Deals at Apple</a></li>
              <li><a href="#">Order Status</a></li>
              <li><a href="#">Shopping Help</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h3>For Business</h3>
            <ul>
              <li><a href="#">Apple and Business</a></li>
              <li><a href="#">Shop for Business</a></li>
            </ul>
            <h3>For Education</h3>
            <ul>
              <li><a href="#">Apple and Education</a></li>
              <li><a href="#">Shop for K–12</a></li>
              <li><a href="#">Shop for College</a></li>
            </ul>
            <h3>For Healthcare</h3>
            <ul>
              <li><a href="#">Apple in Healthcare</a></li>
              <li><a href="#">Mac in Healthcare</a></li>
              <li><a href="#">Health on Apple Watch</a></li>
              <li><a href="#">Health Records on iPhone and iPad</a></li>
            </ul>
            <h3>For Government</h3>
            <ul>
              <li><a href="#">Shop for Government</a></li>
              <li><a href="#">Shop for Veterans and Military</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h3>Apple Values</h3>
            <ul>
              <li><a href="#">Accessibility</a></li>
              <li><a href="#">Education</a></li>
              <li><a href="#">Environment</a></li>
              <li><a href="#">Inclusion and Diversity</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Racial Equity and Justice</a></li>
              <li><a href="#">Supply Chain Innovation</a></li>
            </ul>
            <h3>About Apple</h3>
            <ul>
              <li><a href="#">Newsroom</a></li>
              <li><a href="#">Apple Leadership</a></li>
              <li><a href="#">Career Opportunities</a></li>
              <li><a href="#">Investors</a></li>
              <li><a href="#">Ethics & Compliance</a></li>
              <li><a href="#">Events</a></li>
              <li><a href="#">Contact Apple</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>More ways to shop: <a href="#">Find an Apple Store</a> or <a href="#">other retailer</a> near you. Or call 1‑800‑MY‑APPLE.</p>
          <p>Copyright © 2025 Apple Inc. All rights reserved.</p>
          <p><a href="#">Privacy Policy</a> | <a href="#">Terms of Use</a> | <a href="#">Sales and Refunds</a> | <a href="#">Legal</a> | <a href="#">Site Map</a></p>
        </div>
      </footer>
    `;
  }
}

customElements.define('base-footer', BaseFooter);
