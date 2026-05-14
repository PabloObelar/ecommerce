import style from "./ListaProducto.module.css";
const ListaProductos = ({ productos }) => {
  return (
    <div className={style.contenedorPrincipal}>
      <h2 className={style.title}>Lista de Productos</h2>
      <div className={style.grid}>
        {productos.map((producto, index) => (
          <div key={index} className={style.card}>
            <h3 className={style.name}>{producto.nombre}</h3>
            <img
              src={producto.img}
              alt={producto.nombre}
              className={style.img}
            />
            <p className={style.precio}>Precio:{producto.precio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListaProductos;
