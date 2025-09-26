import { Link as RouterLink } from 'react-router-dom'; // Importa Link da react-router-dom
import './styles/Link.css';

function Link({ to, children }) {
    return (
        <div className="link_option">
            <RouterLink to={to}>{children}</RouterLink> {/* Usa RouterLink per la navigazione */}
        </div>
    );
}

export default Link;
