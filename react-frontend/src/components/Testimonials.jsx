import { useState } from "react";
import { testimonials } from "../data";
import SectionTitle from "./SectionTitle";

function Testimonials() {
  // which review is showing (arrows change it)
  const [index, setIndex] = useState(0);
  const reviews = testimonials.reviews;
  const review = reviews[index];

  const prev = () => setIndex((index - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((index + 1) % reviews.length);

  return (
    <section className="grey-bg">
      <div className="container">
        <SectionTitle title="Testimonials" subTitle={testimonials.subTitle} />

        <div className="review-box">
          <div className="review-text">
            <h3>{review.heading}</h3>
            {review.paragraphs.map((text, i) => (
              <p className="italic" key={i}>{text}</p>
            ))}

            <div className="client">
              <img src={review.image} alt={review.name} />
              <div>
                <h4>{review.name}</h4>
                <p className="grey-text">{review.job}</p>
              </div>
            </div>
          </div>

          <div className="review-img">
            <img src={review.image} alt={review.name} />
          </div>
        </div>

        <div className="arrows">
          <button type="button" onClick={prev} aria-label="Previous review">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button type="button" onClick={next} aria-label="Next review">
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
