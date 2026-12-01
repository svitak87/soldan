import "./AboutUs.css";

export const AboutUs = () => {
  return (
    <div className="about-us">
      <p className="about-us__paragraph about-us__paragraph--lead">
        Lo primero que se propusieron, cuentan, fue{" "}
        <span className="about-us__quote">“interactuar con el barrio, ser vecinos”</span>. Fue
        la manera más natural de trasladar lo que ya hacían en las juntadas, sin
        que tuviera un formato de estrategia. Y funcionó: la devolución del
        público, dicen, fue{" "}
        <span className="about-us__quote">“hermosa”</span>, con la gente
        agradeciendo{" "}
        <span className="about-us__quote">“tanto la comida como el trato”</span>.
      </p>

      <p className="about-us__paragraph about-us__paragraph--body">
        Ahí aparece algo más grande que el local en sí. En un momento en que
        buena parte del consumo se resuelve a través de las apps, sin cruzar una
        puerta, Soldán apostó a lo contrario: un espacio físico que se mete
        dentro del tejido del barrio, que se vuelve parte de los recorridos
        cotidianos de la gente. Los cuatro socios, nacidos en los años 60, no
        reniegan de la tecnología ni de las redes. Pero distinguen con claridad
        qué no reemplaza nada de eso:{" "}
        <span className="about-us__quote">
          “La cocina, el hecho de cocinar, sigue siendo lo mismo, no hay forma,
          es un hecho físico, amoroso, creativo, y el contacto con el barrio
          también lo es”</span>.
      </p>
    </div>
  );
};
