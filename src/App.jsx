import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoute from "./routes/AppRoutes";
import Nabvar from "./components/Navbar";
import Footer from "./components/Footer";
import "./styles/App.css"

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-layout google-sans-text">
        <Nabvar />
        <main className="main-contenido">
          <AppRoute />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
