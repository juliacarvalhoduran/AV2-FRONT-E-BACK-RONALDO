"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProfessorCard from "../components/ProfessorCard";

export default function Professores() {
  const [professores, setProfessores] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/professores")
      .then((res) => res.json())
      .then((dados) => setProfessores(dados));
  }, []);

  return (
    <main>
      <Link href="/" className="back-link">
        ← Voltar ao início
      </Link>

      <h1>Professores</h1>
      <p>Lista de professores cadastrados</p>

      <p className="record-count">
        {professores.length} professores cadastrados
      </p>

      <div className="data-grid">
        {professores.map((professor) => (
          <ProfessorCard
            key={professor.id}
            nome={professor.nome}
            area={professor.area}
          />
        ))}
      </div>
    </main>
  );
}