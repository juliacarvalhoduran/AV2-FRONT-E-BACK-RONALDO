import Link from "next/link";

export default function Home() {
  return (
    <main>
      <span className="subtitle">PORTAL ACADÊMICO</span>

      <h1>Bem-vindo ao Sistema Acadêmico!</h1>

      <p>
        Consulte as informações acadêmicas em um único lugar.
      </p>

      <div className="home-grid">

        <div className="home-card">
          <h2>Alunos</h2>
          <p>Consulte os alunos cadastrados.</p>
          <Link href="/alunos" className="button">
            Acessar →
          </Link>
        </div>

        <div className="home-card">
          <h2>Cursos</h2>
          <p>Conheça os cursos disponíveis.</p>
          <Link href="/cursos" className="button">
            Acessar →
          </Link>
        </div>

        <div className="home-card">
          <h2>Professores</h2>
          <p>Consulte o corpo docente.</p>
          <Link href="/professores" className="button">
            Acessar →
          </Link>
        </div>

      </div>
    </main>
  );
}