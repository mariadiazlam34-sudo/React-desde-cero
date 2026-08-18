import Producto from "./components/Producto";
import "./App.css";

function App() {
  const productos = [
    {
      id: 1,
      categoria: "Camisetas",
      nombre: "Camiseta básica",
      descripcion: "Camiseta de algodón para uso diario",
      precio: "45.000",
      imagen: "https://www.hdhumandignity.com/cdn/shop/files/ChatGPTImage23feb2026_03_13_41p.m..png?v=1775493946&width=1024"
    },
    {
      id: 2,
      categoria: "Pantalones",
      nombre: "Jean clásico",
      descripcion: "Jean de corte recto para mujer",
      precio: "120.000",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUlOnXFerRhCqTHgmJ49S1DkckNSiZHIuNrvqFVHZasF31cB4twOMIXfM&s=10"
    },
    {
      id: 3,
      categoria: "Zapatos",
      nombre: "Tenis blancos",
      descripcion: "Tenis casuales para uso diario",
      precio: "150.000",
      imagen: "https://dekosas.vtexassets.com/arquivos/ids/268441/image-9dbeb8b78ac141f9afb46f6a54689070.jpg?v=638604942560070000"
    },
    {
      id: 4,
      categoria: "Chaquetas",
      nombre: "Chaqueta denim",
      descripcion: "Chaqueta de mezclilla clásica",
      precio: "95.000",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToojweZwRgIjP3NlFieBDsmF_9I1jSWLyH_O_VTx64FA&s"
    },
    {
      id: 5,
      categoria: "Accesorios",
      nombre: "Gorra ajustable",
      descripcion: "Gorra de algodón unitalla",
      precio: "30.000",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJn-Mx-B-tPqTEYVvLdb4Bl4A1iux1fpRP3wQHBZBZAw&s=10"
    }
  ];

  return (
    <main className="app">
      <h1>Catálogo de Ropa</h1>
      <section className="catalogo">
        {productos.map((producto) => (
          <Producto
            key={producto.id}
            categoria={producto.categoria}
            nombre={producto.nombre}
            descripcion={producto.descripcion}
            precio={producto.precio}
            imagen={producto.imagen}
          />
        ))}
      </section>
    </main>
  );
}

export default App;