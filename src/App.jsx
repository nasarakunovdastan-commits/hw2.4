import "./App.css";

import Header from './components/header/header';
import HeroBlock from './components/heroblock/heroblock';
import InfoBlock from './components/infoblock/infoblock';
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header
        logo="TravelGo"
        home="Главная"
        about="О нас"
        contacts="Контакты"
      />

      <HeroBlock
        title="Открой мир вместе с нами!"
        description="Найди лучшие места для отдыха и отправляйся навстречу приключениям."
        buttonText="Начать путешествие"
      />

      <InfoBlock
        title="Популярные направления"
        description="Выбирай место для своего следующего путешествия."
        buttonText="Узнать больше"
        places={[
          {
            name: "Мальдивы",
            text: "Красивые пляжи и чистое море.",
          },
          {
            name: "Швейцария",
            text: "Горы, природа и свежий воздух.",
          },
          {
            name: "Турция",
            text: "Отдых, море и интересные места.",
          },
        ]}
      />

      <Footer
        logo="TravelGo"
        text="Путешествуй и открывай новые места!"
        year="© 2026 TravelGo"
      />
    </>
  );
}

export default App;
