export default function Footer({ onHome }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="/" onClick={onHome}>
              <img className="mark" src="/assets/sanket-logo.jpg" width="42" height="42" alt="Sanket PTT logo" />
              <span className="name">
                Sanket <b>PTT</b>
              </span>
            </a>
            <p>Push-to-talk that is heard — and written — for modern security and operations teams.</p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <a href="#/features">Features</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#/product">Product</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#/product">Product</a>
              </li>
              <li>
                <a href="#/contact">Contact</a>
              </li>
              <li>
                <a href="#/contact">Support</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <a href="#">Privacy</a>
              </li>
              <li>
                <a href="#">Terms</a>
              </li>
              <li>
                <a href="#">Security</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Sensepart Technologies. All rights reserved.</span>
          <span>Push-to-Talk · Real-Time Communication</span>
        </div>
      </div>
    </footer>
  );
}
