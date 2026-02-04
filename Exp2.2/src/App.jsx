import React from "react";

const cardData = [
  {
    id: 1,
    title: "Web Development",
    text: "Build responsive websites using modern tools.",
    image: "https://picsum.photos/seed/web/600/400",
  },
  {
    id: 2,
    title: "Machine Learning",
    text: "Learn models, data, and real-world AI applications.",
    image: "https://picsum.photos/seed/ml/600/400",
  },
  {
    id: 3,
    title: "Cloud Computing",
    text: "Deploy apps and scale with cloud platforms.",
    image: "https://picsum.photos/seed/cloud/600/400",
  },
  {
    id: 4,
    title: "Cyber Security",
    text: "Understand security basics and protect systems.",
    image: "https://picsum.photos/seed/security/600/400",
  },
  {
    id: 5,
    title: "App Development",
    text: "Create mobile apps with great UI and features.",
    image: "https://picsum.photos/seed/app/600/400",
  },
  {
    id: 6,
    title: "Data Structures",
    text: "Strengthen problem-solving with DSA practice.",
    image: "https://picsum.photos/seed/dsa/600/400",
  },
];

function CardItem({ item }) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100 shadow-sm">
        <img
          src={item.image}
          className="card-img-top"
          alt={item.title}
          style={{ height: 180, objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{item.title}</h5>
          <p className="card-text text-muted">{item.text}</p>

          <button className="btn btn-primary mt-auto">
            Explore
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold">Experiment-2: Card-Based Layout</h2>
        <p className="text-muted mb-0">
          Card-based UI using Bootstrap grid and cards (dynamic rendering).
        </p>
      </div>

      <div className="row g-4">
        {cardData.map((item) => (
          <CardItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
