import React from "react";
import "../styles/Sobremi.css";

const SobreMi = () => {
  return (
    <>
      <h1 className="gravitas-one-regular">Sobre mí</h1>
      <div className="sobremi">
        <div className="columna-sobremi">
          <p>
            Hola, soy Jorge Hernández (<strong>Jorgito</strong>), desarrollador web, originario de <strong>Honduras </strong>
            con más de 4 años de experiencia trabajando en proyectos digitales
            como freelance desde 2022.
          </p>

          <p>
            Me especializo en crear sitios web atractivos y funcionales,
            encargándome tanto del diseño como del desarrollo completo, para que
            mis clientes no tengan que preocuparse por la parte técnica. <strong>Mis habilidades:</strong>
          </p>
        </div>
        <div className="columna-sobremi">
          <div className="habilidades-grid">
            <div className="habilidad">
              <i className="fas fa-palette"></i>
              <span>Diseño Web</span>
            </div>

            <div className="habilidad">
              <i className="fas fa-code"></i>
              <span>Frontend</span>
            </div>

            <div className="habilidad">
              <i className="fas fa-server"></i>
              <span>Backend</span>
            </div>

            <div className="habilidad">
              <i className="fas fa-cogs"></i>
              <span>Sistemas</span>
            </div>

            <div className="habilidad">
              <i className="fas fa-database"></i>
              <span>Bases de Datos</span>
            </div>

            <div className="habilidad">
              <i className="fas fa-shopping-cart"></i>
              <span>Tiendas Online</span>
            </div>

            <div className="habilidad">
              <i className="fas fa-bolt"></i>
              <span>JavaScript</span>
            </div>

            <div className="habilidad">
              <i className="fas fa-cloud"></i>
              <span>Servidores</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SobreMi;
