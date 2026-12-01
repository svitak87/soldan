import "./Footer.css";

export const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Soldán cocina de barrio.</h2>

          <p>
            Comidas caseras, pastrón artesanal y productos de almacén. Calidad,
            sabor y atención personalizada en La Paternal.
          </p>
        </div>

        <div className="footer-contact">
          <h3>Contacto</h3>

          <p>
            <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
            Paz Soldán 4971. La Paternal
          </p>

          <p>
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            <a href="https://wa.me/541136185348" target="_blank" rel="noopener noreferrer">
              11 3660-4885
            </a>
          </p>

          <p>
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            <a href="mailto:soldan.ayc@gmail.com" target="_blank" rel="noopener noreferrer">
              soldan.ayc@gmail.com
            </a>
          </p>
        </div>

        <div className="footer-payment" id="medios-de-pago">
          <h3>Medios de pago</h3>

          <div className="payment-icons">
            <i className="fa-brands fa-cc-visa" title="Visa"></i>
            <i className="fa-brands fa-cc-mastercard" title="Mastercard"></i>
            <i className="fa-brands fa-cc-amex" title="American Express"></i>

            <span className="payment-text">Mercado Pago</span>
            <span className="payment-text">Transferencia</span>
            <span className="payment-text">Efectivo</span>
          </div>
        </div>

        <div className="footer-social">
          <h3>Seguinos</h3>

          <div className="social-icons">
            <a
              href="https://www.instagram.com/soldan.ayc/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="https://www.facebook.com/p/Sold%C3%A1n-Almac%C3%A9n-Comidas-61573374293933/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
            >
              <i className="fa-brands fa-facebook-f"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Soldán almacén y comidas. Todos los
          derechos reservados.
          <br />
          Hecho a mano con <i className="fa-solid fa-heart"></i>
        </p>
      </div>
    </div>
  );
};
