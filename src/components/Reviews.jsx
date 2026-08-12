import "../css/Reviews.css";

export default function Reviews() {
  const reviews = [
    {
      name: "Ahmed Khan",
      review:
        "Excellent service. Cars are clean and booking is very easy."
    },
    {
      name: "Sara Malik",
      review:
        "Affordable prices and professional support. Highly recommended."
    },
    {
      name: "Usman Ali",
      review:
        "Best rental experience. The whole process was smooth."
    }
  ];

  return (
    <section className="reviews-section">
      <h2>What Our Customers Say</h2>

      <p>
        Trusted by hundreds of happy customers
      </p>

      <div className="reviews">
        {reviews.map((item, index) => (
          <div
            className="review-card"
            key={index}
          >
            <div className="quote">
              ❝
            </div>

            <p className="review-text">
              {item.review}
            </p>

            <div className="review-user">
              <div className="avatar">
                👤
              </div>

              <h3>{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}