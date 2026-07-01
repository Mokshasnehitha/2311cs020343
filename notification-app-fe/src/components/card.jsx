

function Card(props) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      <button>Open</button>
    </div>
  );
}

export default Card;