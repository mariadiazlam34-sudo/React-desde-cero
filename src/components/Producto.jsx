export default function Producto({ nombre, descripcion, precio, categoria }) {
  return (
    <article className="producto">
      <p>{categoria}</p>
      <h2>{nombre}</h2>
      <p>{descripcion}</p>
      <strong>${precio}</strong>
    </article>
  );
}
