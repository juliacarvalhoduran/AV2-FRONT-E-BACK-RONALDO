"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AlunoCard from "../components/AlunoCard";

export default function Alunos() {
  const [alunos, setAlunos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/alunos")
      .then((res) => res.json())
      .then((dados) => setAlunos(dados));
  }, []);

  return (
    <main>
      <Link href="/" className="back-link">
        ← Voltar ao início
      </Link>

      <h1>Alunos</h1>
      <p>Lista de alunos cadastrados</p>

      <p className="record-count">
        {alunos.length} alunos cadastrados
      </p>

      <div className="data-grid">
        {alunos.map((aluno) => (
          <AlunoCard
            key={aluno.id}
            nome={aluno.nome}
            curso={aluno.curso}
          />
        ))}
      </div>
    </main>
  );
}