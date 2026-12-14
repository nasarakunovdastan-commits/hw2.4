import './footer.css';

const Footer = (props) => {
  return (
    <footer className="footer" id="contacts">
      <h3>{props.logo}</h3>
      <p>{props.text}</p>
      <p>{props.year}</p>
    </footer>
  );
};

export default Footer;
