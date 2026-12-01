import { useCallback, useEffect, useRef, useState } from "react";
import "./Gallery.css";

import sandwichesImage from "../../assets/images/menu/sandwiches/sr-pastron.png";
import platosImage from "../../assets/images/menu/platos-ensaladas/ensalada-de-pastron.png";
import especialesImage from "../../assets/images/menu/especiales-soldan/picada.png";
import porcionesImage from "../../assets/images/menu/porciones/hummus.png";
import bebidasImage from "../../assets/images/menu/bebidas-casa/infusiones-caseras.png";
import postresImage from "../../assets/images/menu/postres-cafe/flan-dulce-de-leche.png";
import almacenImage from "../../assets/images/menu/almacen/aceites-oliva.png";

const galleryItems = [
  {
    id: "sandwiches",
    category: "Sandwiches",
    alt: "Sándwich de pastrón Sr. Pastrón en pan casero",
    image: sandwichesImage
  },
  {
    id: "platos-ensaladas",
    category: "Platos y ensaladas",
    alt: "Ensalada de pastrón con verdes, arroz yamaní y garbanzos crocantes",
    image: platosImage
  },
  {
    id: "especiales-soldan",
    category: "Especiales Soldán",
    alt: "Picada de focaccia con hummus, pickles y berenjenas",
    image: especialesImage
  },
  {
    id: "porciones",
    category: "Porciones",
    alt: "Porción de hummus de la casa",
    image: porcionesImage
  },
  {
    id: "bebidas-casa",
    category: "Bebidas de la casa",
    alt: "Infusiones caseras del almacén",
    image: bebidasImage
  },
  {
    id: "postres-cafe",
    category: "Postres y café",
    alt: "Flan casero con dulce de leche",
    image: postresImage
  },
  {
    id: "almacen",
    category: "Productos de almacén",
    alt: "Aceites de oliva y productos de almacén",
    image: almacenImage
  }
];

const Chevron = ({ direction }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {direction === "prev" ? (
      <polyline points="15 18 9 12 15 6" />
    ) : (
      <polyline points="9 18 15 12 9 6" />
    )}
  </svg>
);

export const Gallery = () => {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setAtStart(track.scrollLeft <= 1);
    setAtEnd(
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 1
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateEdges();
    track.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);

    return () => {
      track.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const scrollByCard = useCallback((direction) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector(".gallery-card");
    if (!card) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap) || parseFloat(styles.gap) || 0;
    const step = card.getBoundingClientRect().width + gap;

    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  return (
    <div className="gallery">
      <button
        type="button"
        className="gallery-nav gallery-nav--prev"
        onClick={() => scrollByCard(-1)}
        disabled={atStart}
        aria-label="Ver imagen anterior"
      >
        <Chevron direction="prev" />
      </button>

      <ul className="gallery-track" ref={trackRef} aria-label="Galería de platos">
        {galleryItems.map((item) => (
          <li className="gallery-card" key={item.id}>
            <figure className="gallery-figure">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="gallery-caption">
                {item.category}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="gallery-nav gallery-nav--next"
        onClick={() => scrollByCard(1)}
        disabled={atEnd}
        aria-label="Ver imagen siguiente"
      >
        <Chevron direction="next" />
      </button>
    </div>
  );
};
