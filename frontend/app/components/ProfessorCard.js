export default function ProfessorCard({ nome, area }) {
  return (
    <div className="data-card">
      <div className="avatar">
        {nome.charAt(0).toUpperCase()}
      </div>

      <h2>{nome}</h2>

      <div className="card-info">
        <span>Área de atuação</span>
        <p>{area}</p>
      </div>
    </div>
  );
}