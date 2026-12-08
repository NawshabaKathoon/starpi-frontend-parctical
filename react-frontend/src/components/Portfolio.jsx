import { useEffect, useState } from "react";
import { portfolio } from "../data";
import SectionTitle from "./SectionTitle";

const API = import.meta.env.VITE_API_URL;

function Portfolio() {
  const [filter, setFilter] = useState("All Work"); // which button is selected
  const [works, setWorks] = useState([]);           // cards from Strapi
  const [loading, setLoading] = useState(true);

  // Runs once when the page opens: get the cards from Strapi
  useEffect(() => {
    fetch(`${API}/api/blogs?populate=*`)
      .then((res) => res.json())
      .then((json) => {
        setWorks(json.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Strapi error:", err);
        setLoading(false);
      });
  }, []);

  // Filter buttons: show only the selected category
  const shownWorks =
    filter === "All Work"
      ? works
      : works.filter((work) => work.category === filter);

  return (
    <section id="portfolio">
      <div className="container">
        <SectionTitle title="Portfolio" subTitle={portfolio.subTitle} />

        <div className="filter">
          {portfolio.filters.map((name) => (
            <button
              key={name}
              type="button"
              className={filter === name ? "active-filter" : ""}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="work-list">
          {loading && <p className="no-work">Loading...</p>}

          {shownWorks.map((work) => (
            <div className="work-card" key={work.documentId}>
              {work.image && (
                <img src={API + work.image.url} alt={work.title} />
              )}
              <div className="work-text">
                <h4 className="small-title">{work.category}</h4>
                <h3>{work.title}</h3>
                <p className="grey-text">{work.description}</p>
              </div>
            </div>
          ))}

          {!loading && shownWorks.length === 0 && (
            <p className="no-work">No projects yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;