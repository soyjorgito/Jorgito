import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Nabvar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className={`navbar-centro ${open ? "open" : ""}`}>
        <a className="navbar-link" href="#inicio">
          Inicio
        </a>
        <a className="navbar-link" href="#sobremi">
          Sobre mí
        </a>
        <a className="navbar-link" href="#proyectos">
          Proyectos
        </a>
      </div>

      <div className="navbar-derecha">
        <a className="navbar-link" href="#contacto">
          Contáctame
        </a>
      </div>

      <div className="hamburguesa" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Nabvar;
