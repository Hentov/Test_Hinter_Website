import { Link } from 'react-router'
import '../css/Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-brand">
                <strong>Test Hinter</strong>
                <span>Училищен проект</span>
            </div>

            <nav className="footer-links">
                <Link to="/">Начало</Link>
                <Link to="/download">Изтегли</Link>
            </nav>

            <p className="footer-copy">© {new Date().getFullYear()} Test Hinter</p>
        </footer>
    );
}

export default Footer;
