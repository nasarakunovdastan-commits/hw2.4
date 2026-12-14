import './infoblock.css';
import Button from '../button/button';

const InfoBlock = (props) => {
  return (
    <section className="info" id="about">
      <h2>{props.title}</h2>

      <p>{props.description}</p>

      <div className="info-cards">
        {props.places.map((place, index) => (
          <div className="info-card" key={index}>
            <h3>{place.name}</h3>
            <p>{place.text}</p>
          </div>
        ))}
      </div>

      <Button text={props.buttonText} type="secondary" />
    </section>
  );
};

export default InfoBlock;
