import './Header.css'
import {Link} from "react-router-dom";

function Header() {
    return (
      <header className="header">
        <Link to="/">
        <h1 className="logo">UrbanStay (logo)</h1>
        <nav>
          <ul className="menu">
            <p>Entrada 1</p>
            <p>Entrada 2</p>
            <p>Entrada 3</p>

          </ul>
        </nav>
        </Link>
      </header>
    );
  }
  
  export default Header;
