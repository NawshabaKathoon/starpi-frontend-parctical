import { home } from "../data";

function Home() {
  return (
    <section id="home" className="home">
      <div className="container home-box">
        <div className="home-left">
          <h1>{home.title}</h1>
          <p>{home.text}</p>

          <div className="home-buttons">
            <a href="#portfolio" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-border">Let's Connect</a>
          </div>

          <div className="numbers">
            {home.numbers.map((n) => (
              <div key={n.label}>
                <h2>{n.value}</h2>
                <p>{n.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="home-right">
          <img src={home.image} alt="Person reading" />
        </div>
      </div>
    </section>
  );
}

export default Home;
