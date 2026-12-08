import { faqs } from "../data";
import SectionTitle from "./SectionTitle";

function Faq() {
  return (
    <section>
      <div className="container">
        <SectionTitle title="Frequently Asked Questions" subTitle={faqs.subTitle} />

        <div className="faq-list">
          {faqs.items.map((item, i) => (
            // the first question starts open, like the HTML version
            <details key={item.question} open={i === 0}>
              <summary>
                {item.question} <i className="fa-solid fa-chevron-right"></i>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
