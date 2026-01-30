"use client";
import { useState } from "react";
import "@/src/index.css"

const App = () => {
  return (
    <div className="app-container">
      <User
        img="https://upload.wikimedia.org/wikipedia/commons/f/fa/LOGO_2iE_AFRIQUE.jpg"
        titre="Fiche étudiant"
        Nom="RAMANAMISETA "
        Prénom="Dera Judicaël"
        Genre="Masculin"
      />
      {/* Formulaire Email */}
      <FormulaireEmail />
    </div>
  );
};

// --- Composants enfants ---
const User = ({ img, titre, Nom, Prénom, Genre }) => {
  return (
    <section className="user">
      <img src={img} />
      <h3 className="titre">{titre}</h3>
      <h1>Nom: {Nom}</h1>
      <h1>Prénom: {Prénom}</h1>
      <h2>Genre: {Genre}</h2>
      <Lettre />
    </section>
  );
};

const Lettre = () => {
  return (
    <section className="lettre">
      <div className="group">
        <div className="mots">
          <div>Coding</div>
          <div>Reading</div>
          <div>Sleeping</div>
        </div>
        <div className="label">Hobbies</div>
      </div>
    </section>
  );
};

const FormulaireEmail = () => {
  const [email, setEmail] = useState("");       
  const [emailAffiche, setEmailAffiche] = useState(""); 

  const gererClic = () => {
    setEmailAffiche(email);
  };

  return (
    <div className="formulaire-email">
      <h2>Adresse Email</h2>
      <input
        type="email"
        placeholder="Écrivez votre adresse email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={gererClic}>OK</button>
      <div className="email-resultat">
        {emailAffiche ? `Adresse Email : ${emailAffiche}` : "Aucune adresse saisie."}
      </div>
    </div>
  );
};


export default App;