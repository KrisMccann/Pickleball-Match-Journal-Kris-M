import { NavLink } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1>Pickleball Match Journal</h1>

            <nav>
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/about">About</NavLink>
            </nav>
        </header>
    );
}

export default Header;