import React from "react";
import { Heart } from "lucide-react";
import logoApoioPet from "../assets/logo-apoio-pet.png";
import "../components/index.css"; // importa o CSS global

export default function ApoioPetLanding() {
  return (
    <div className="page">
        
      {/* Cabeçalho */}
      <header className="header">
        <nav className="nav container">
          <div className="nav-left">
            <img src={logoApoioPet} alt="Logo Apoio Pet" className="logo" />
            <span className="brand">Apoio Pet</span>
          </div>
          <div className="nav-right">
            <a href="#inicio" className="link">Início</a>
            <a href="#sobre" className="link">Sobre</a>
            <a href="#adotar" className="link">Adotar</a>
            <a href="#ajudar" className="link">Como ajudar</a>
            <button className="btn primary">Entrar</button>
          </div>
        </nav>
      </header>

      {/* Seção principal */}
      <main className="container hero">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="title">
              Juntos por um <br />
              futuro melhor <br />
              para <span className="accent">nossos pets</span>
            </h1>
            <p className="subtitle">
              Uma iniciativa dedicada ao amparo de animais abandonados, promovendo engajamento social e controle de zoonoses em nossa comunidade.
            </p>
            <div className="buttons">
              <button className="btn primary">
                <Heart className="icon" />
                Quero ajudar
              </button>
              <button className="btn secondary">Saiba mais</button>
            </div>
          </div>

          {/* <div className="hero-image">
            <div className="decor-bg"></div>
            <div className="decor-circle decor1"></div>
            <div className="decor-circle decor2"></div>
          </div> */}
        </div>
      </main>
    </div>
  );
}
