export default function CursoCard({ nome, duracao }) {
  return (
    <div className="data-card">
      <div className="avatar">
        {nome.charAt(0).toUpperCase()}
      </div>

      <h2>{nome}</h2>

      <div className="card-info">
        <span>Duração</span>
        <p>{duracao}</p>
      </div>
    </div>
  );
}