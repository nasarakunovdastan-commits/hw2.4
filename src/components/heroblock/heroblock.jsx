import './heroblock.css';
import Button from '../button/button';

const HeroBlock = (props) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{props.title}</h1>
        <p>{props.description}</p>

        <Button text={props.buttonText} type="primary" />
      </div>
    </section>
  );
};

export default HeroBlock;
