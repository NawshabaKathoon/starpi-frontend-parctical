import { services } from "../data";
import SectionTitle from "./SectionTitle";

function Services() {
  return (
    <section id="services">
      <div className="container">
        <SectionTitle title="Services" subTitle={services.subTitle} />

        <div className="services-box">
          <div className="services-left">
            <h2>{services.heading}</h2>
            <p>{services.text}</p>
            <a href="#services" className="btn-small">See all services</a>
          </div>

          <div className="services-cards">
            {services.cards.map((card) => (
              <div className="service-card" key={card.title}>
                <i className={card.icon}></i>
                <h3>{card.title}</h3>
                <p className="grey-text">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
