"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CursoCard from "../components/CursoCard";

export default function Cursos() {
  const [cursos, setCursos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/cursos")
      .then((res) => res.json())
      .then((dados) => setCursos(dados));
  }, []);

  return (
    <main>
      <Link href="/" className="back-link">
        ← Voltar ao início
      </Link>

      <h1>Cursos</h1>
      <p>Lista de cursos cadastrados</p>

      <p className="record-count">
        {cursos.length} cursos cadastrados
      </p>

      <div className="data-grid">
        {cursos.map((curso) => (
          <CursoCard
            key={curso.id}
            nome={curso.nome}
            duracao={curso.duracao}
          />
        ))}
      </div>
    </main>
  );
}