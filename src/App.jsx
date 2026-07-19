import { Toaster } from "react-hot-toast";
import Form from "./components/Form";

const App = () => {
  return (
    <>
      <Toaster />
      <header className="site-header">
        <a className="logo" href="#">
          <img
            src="./logo.svg"
            alt="Base apparel"
            width="100.78"
            height="19.94"
          />
        </a>
      </header>
      <main className="main-content">
        <section className="hero">
          {/* Hero image  */}
          <div className="hero__image-container">
            <picture>
              <source media="(min-width:1024px)" srcSet="./hero-image-lg.jpg" />
              <source media="(min-width:768px)" srcSet="./hero-image-md.jpg" />
              <img
                className="hero__image"
                src="./hero-image-sm.jpg"
                alt="Woman wearing a peach-colored shirt from Base Apparel."
                width="375"
                height="250"
              />
            </picture>
          </div>

          {/* Hero content */}
          <div className="hero__content">
            <h1 className="hero__title">
              WE'RE<strong>COMING SOON</strong>
            </h1>
            <p className="hero__description">
              Hello fellow shoppers! We're currently building our new fashion
              store. Add your email below to stay up-to-date with announcements
              and our launch deals.
            </p>

            <Form />
          </div>
        </section>
      </main>
    </>
  );
};

export default App;
