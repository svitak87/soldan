
import "./Location.css";

export const Location = () => {
  return (
    <section className="location" id="ubicacion">

      <div className="location-content">
        <div className="location-info">
          <h3>Visitanos en nuestro local</h3>

          <p>
            <i className="fa-solid fa-location-dot"></i>
            Paz Soldán 4971, La Paternal, CABA
          </p>

          <p>
            <i className="fa-regular fa-clock"></i>
            Mar-Jue 11:30–17:00 hs / Vie-Sab 11:30-23:00 hs / Dom 12:00–16:00 hs
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Paz+Soldán+4971,+La+Paternal,+CABA"
            target="_blank"
            rel="noopener noreferrer"
            className="location-button"
          >
            <i className="fa-solid fa-diamond-turn-right"></i>
            Cómo llegar
          </a>
        </div>

        <div className="location-map">
          <iframe
            src="https://www.google.com/maps?q=Paz+Soldán+4971,+La+Paternal,+CABA&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de La Isla de la Paternal"
          ></iframe>
        </div>
      </div>
    </section>
  );
};
