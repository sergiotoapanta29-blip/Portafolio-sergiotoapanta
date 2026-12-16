import Main from "../Main/Main"
import "./Header.css"
import { Link } from "react-router";


const Header = () => {
    return (
        <header className="header">
            <nav className="navbar__container">
                <p className="navbar__logo">SergioToapanta</p>
                <ul className="navbar__menu">
                    <li><a href="#">Inicio</a></li>
                    <li><a href="#about">Sobre mi</a></li>
                    <li><a href="#proyect">Proyectos</a></li>
                    <li><a href="#experticie">Experticia</a></li>
                    <li><a href="#contact">Contacto</a></li>
                    
                    <li><Link to="/login">Ingresar</Link></li>
                    <li><Link to="/register">Registrar</Link></li>

                    
                </ul>
            </nav>
            <Main />
        </header>
    )
}

export default Header