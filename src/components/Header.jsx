import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
    return (
        <header className="site-header">
            <h1>Pickleball Match Journal</h1>

            <nav>
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/about">About</NavLink>
            </nav>
        </header>
    );
}

export default Header;