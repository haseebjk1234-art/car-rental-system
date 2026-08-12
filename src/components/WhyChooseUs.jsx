import "../css/WhyChooseUs.css";

export default function WhyChooseUs() {
  const features = [
    {
      icon: "🏷️",
      title: "Affordable Price",
      desc: "Best rental rates with absolutely no hidden charges."
    },
    {
      icon: "🚘",
      title: "Premium Cars",
      desc: "Clean, comfortable and well-maintained vehicles."
    },
    {
      icon: "🎧",
      title: "24/7 Support",
      desc: "Our support team is always available for assistance."
    },
    {
      icon: "🗺️",
      title: "Easy Booking",
      desc: "Book your favourite vehicle within minutes."
    }
  ];

  return (
    <section className="why-section">
      <h2>Why Choose Us?</h2>

      <p className="subtitle">
        Making every journey comfortable and stress-free
      </p>

      <div className="why-list">
        {features.map((item, index) => (
          <div
            className="why-card"
            key={index}
          >
            <div className="why-icon">
              {item.icon}
            </div>

            <div className="why-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>

            <div className="tick">
              ✔
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}