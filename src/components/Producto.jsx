export default function Producto({ nombre, descripcion, precio, categoria, imagen }) {
  return (
    <article className="producto">
      <img src={imagen} alt={nombre} />
      <p className="categoria">{categoria}</p>
      <h2>{nombre}</h2>
      <p>{descripcion}</p>
      <strong>${precio}</strong>
    </article>
  );
}
