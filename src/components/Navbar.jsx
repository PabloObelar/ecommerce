import style from "./Navbar.module.css";
import { FaShoppingCart } from "react-icons/fa";
import LogoImg from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className={style.navbar}>
      <div className={style.logoContainer}>
        <img
          src={LogoImg}
          alt="tienda Pablito logo"
          className={style.logoImage}
        />
      </div>
      <ul className={style.link}>
        <li>
          <a href="#inicio">Inicio</a>
        </li>
        <li>
          <a href="#producto">Productos</a>
        </li>
        <li>
          <a href="#contacto">Contactos</a>
        </li>
        <li>
          <a href="#carrito" className={style.carritoIcon}>
            <span>
              Carrito <FaShoppingCart />
            </span>
          </a>
        </li>
      </ul>
    </nav>
  );
};
export default Navbar;
