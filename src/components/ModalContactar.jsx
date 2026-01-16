import React, { useState } from "react";
import emailjs from "emailjs-com";
import "../styles/ModalContactar.css";

const ModalContactar = ({ closeModal }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_yhybag5",
        "template_pv0ijql",
        form,
        "0m8sQX1omvvAuWNSE"
      )
      .then(
        (result) => {
          alert("Correo enviado con éxito ✅");
          closeModal();
        },
        (error) => {
          alert("Error al enviar el correo ❌");
        }
      );
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div
        className="modal-contenido"
        onClick={(e) => e.stopPropagation()} // Evita cerrar al hacer clic dentro
      >
        <button className="modal-cerrar" onClick={closeModal}>
          &times;
        </button>

        <h2 className="gravitas-one-regular">Contáctame</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Tu nombre"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Tu correo"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Tu mensaje"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Enviar</button>
        </form>
      </div>
    </div>
  );
};

export default ModalContactar;
