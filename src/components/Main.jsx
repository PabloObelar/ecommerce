import ListaProductos from "./ListaProductos";
import style from "./Main.module.css";
const Main = () => {
  const productos = [
    {
      nombre: "Playstation 5",
      precio: "Usd3000",
      img: "https://i.blogs.es/56cc33/ps5-pro/500_333.jpeg",
    },
    {
      nombre: "Iphone 17Pro Max",
      precio: "Usd3800",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtxZ3gLSt-JBM4tqtRWhg6E33cG8mKjRWcNw&s",
    },
    {
      nombre: "Tv Smart Samsung",
      precio: "Usd6000",
      img: "https://media.flixcar.com/webp/synd-asset/Samsung-124326728-ar-crystal-uhd-cu7000-un55cu7000gczb-536471168--Download-Source--zoom.png",
    },
  ];
  return (
    <>
      <h2 className={style.title}>Tiendita de Pablo</h2>
      <ListaProductos productos={productos} />
    </>
  );
};
export default Main;
