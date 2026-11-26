import { Menu } from "../components/menu/Menu";
import { Navbar } from "../components/navbar/Navbar";
import "./Home.css";

export const Home = () => {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <section className="hero-section">
          <img
            src="/hero-image.png"
            alt="Los amigos detrás del almacén de La Paternal"
            className="hero-image"
            width="1920"
            height="900"
            fetchPriority="high"
            decoding="async"
          />

          <div className="hero-overlay">
            <div className="hero-content">
              <span className="hero-category">SE DICE DE MI</span>

              <h1>
                El proyecto de unos amigos en La Paternal: un pastrón
                inolvidable
              </h1>

              <p>
                De largas comidas entre amigos nació un almacén que hoy conserva
                esa esencia en cada plato.
              </p>
            </div>
          </div>
        </section>
        <section>
          <Menu />
        </section>
      </main>
      <footer></footer>
    </>
  );
};
