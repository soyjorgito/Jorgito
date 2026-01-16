import React, { useState } from "react";
import "../styles/Navbar.css";
import ModalContactar from "./ModalContactar.jsx"; // Nuevo componente para el modal

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false); // Estado del modal

  return (
    <>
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
          <button
            className="navbar-link"
            onClick={() => setModalOpen(true)}
          >
            Contáctame
          </button>
        </div>

        <div className="hamburguesa" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Modal */}
      {modalOpen && <ModalContactar closeModal={() => setModalOpen(false)} />}
    </>
  );
};

export default Navbar;
