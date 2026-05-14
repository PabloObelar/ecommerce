import style from "./Footer.module.css";
import { FaCcMastercard } from "react-icons/fa";

const Footer = () => {
  return (
    <div className={style.footer}>
      <div className={style.container}>
        <div className={style.section}>
          <h3>Contacto</h3>
          <p>
            Buenos Aires, <span>Argentina</span>
          </p>
          <p>tiendapablito♠@gmail.com</p>
          <div className={style.social}>
            <p>Instagram</p>
            <p>Tel: 111245454</p>
          </div>
        </div>
        <div className={style.section}>
          <h3>Legal</h3>
          <ul>
            <li>
              {" "}
              <a href="#politicas">Politicas de devolucion</a>
            </li>
            <li>
              <a href="#terminos">Terminos y condiciones</a>
            </li>
            <li>
              <a href="#faq">Preguntas Frecuentes</a>
            </li>
          </ul>
        </div>
        <div className={style.section}>
          <h3>Medios de pago</h3>
          <p>Aceptamos tarjetas de crédito, débito y Mercado Pago</p>
          <div className={style.payments}>
            <FaCcMastercard />
          </div>
        </div>
      </div>
      <div className={style.bottomBar}>
        <p>
          {" "}
          &copy;{new Date().getFullYear()} - Tienda Pablito. Todos los derechos
          reservados.
        </p>
      </div>
    </div>
  );
};
export default Footer;
