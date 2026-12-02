import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo">
        Sistema Acadêmico
      </Link>

      <nav className="menu">
        <Link href="/">Início</Link>
        <Link href="/alunos">Alunos</Link>
        <Link href="/cursos">Cursos</Link>
        <Link href="/professores">Professores</Link>
      </nav>
    </header>
  );
}