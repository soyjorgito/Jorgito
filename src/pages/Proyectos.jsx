import React from "react";
import img_proyecto1 from "../assets/img/proyecto_1.png";
import "../styles/proyectos.css"

const Proyectos = () => {
  return (
    <section className="proyectos">
      <h1 className="gravitas-one-regular">Proyectos Recientes</h1>

      <a
        href="https://ndbrestoration.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="proyecto-card"
      >
        <div className="proyecto-imagen">
          <img src={img_proyecto1} alt="Proyecto web desarrollado" />
        </div>

        <div className="proyecto-nombre">
          <h3>NDBRESTORATION SERVICE</h3>
        </div>
      </a>
    </section>
  );
};

export default Proyectos;


