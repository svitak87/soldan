import "./Navbar.css"

export const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container-fluid">

        <a href="/">
          <img
            className="navbar-brand"
            src="/soldan-logo.png"
            alt="Soldán Almacén & Comidas"
            width="184"
            height="176"
          />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">

            <li className="nav-item">
              <a
                className="nav-link active"
                aria-current="page"
                href="#se-dice-de-mi"
              >
                Se dice de mi
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#ubicacion">
                Ubicación
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#ubicacion">
                Horario
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#menu">
                Menú
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contacto">
                Presupuesto
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#medios-de-pago">
                Medios de pago
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};