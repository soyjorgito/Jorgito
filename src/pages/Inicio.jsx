import React from "react";
import SobreMi from "./SobreMi";
import Proyectos from "./Proyectos";
import "../styles/Inicio.css";
import img_soyjorgito from "../assets/img/soyjorgito.png"

const Home = () => {
  return (
    <>
      <section id="inicio" className="section-full">
        <div className="inicio">
          <div className="columna">
            <h3>HOLA, SOY JORGITO</h3>
            <p className="gravitas-one-regular">Desarrollador Web</p>
            <p>
              Desarrollo páginas web a medida, encargándome del diseño y del
              funcionamiento completo del sistema. Creo soluciones simples,
              seguras y adaptadas a las necesidades de cada negocio.
            </p>
          </div>

          <div className="columna">
            <img src={img_soyjorgito} alt="jorgito" />
          </div>
        </div>
      </section>
      <section id="sobremi" className="section-full">
        <SobreMi />
      </section>
      <section id="proyectos" className="section-full">
        <Proyectos />
      </section>
    </>
  );
};

export default Home;
