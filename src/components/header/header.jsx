import "./header.css";
import logo from "../../assets/logo.png";

const Header = (props) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src={logo} alt="TravelGo" />
          <h2>{props.logo}</h2>
        </div>

        <nav>
          <a href="#home">{props.home}</a>
          <a href="#about">{props.about}</a>
          <a href="#contacts">{props.contacts}</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
