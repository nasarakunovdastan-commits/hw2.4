import './button.css';

const Button = (props) => {
  return (
  <button className={`button ${props.type}`}>
    {props.text}
  </button>
  );
};

export default Button;
