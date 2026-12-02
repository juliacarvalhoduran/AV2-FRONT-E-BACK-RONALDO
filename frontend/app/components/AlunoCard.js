export default function AlunoCard({ nome, curso }) {
  return (
    <div className="data-card">
      <div className="avatar">
        {nome.charAt(0).toUpperCase()}
      </div>

      <h2>{nome}</h2>

      <div className="card-info">
        <span>Curso</span>
        <p>{curso}</p>
      </div>
    </div>
  );
}