import { Navbar } from "../components/navbar/Navbar";
// import { InfoBlocks } from "../components/contact/Infoblocks";
import { AboutUs } from "../components/aboutUs/AboutUs.jsx";
import { Gallery } from "../components/gallery/Gallery";
import { Location } from "../components/location/Location";
import { Footer } from "../components/footer/Footer";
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
        {/* <section id="contact" className="contact-section">
          <InfoBlocks />
        </section> */}
        <section id="about-us">
          <h2>Se dice de nosotros:</h2>
          <AboutUs />
        </section>
        <section id="gallery">
          <h2>Delicias Soldán</h2>
          <p>Descubre nuestra cocina</p>
          <Gallery />
        </section>
        <section id="location">
          <Location />
        </section>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};
