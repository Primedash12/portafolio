import { useState } from "react";
import { FaLaptopCode, FaDatabase, FaUsers } from "react-icons/fa";

export default function About() {
  const cards = [
    {
      title: "Experiencia",
      description: "Más de 3 años desarrollando aplicaciones web y móviles.",
      details: "He trabajado en múltiples proyectos usando PHP, React, y MySQL . He desarrollado apps móviles y sistemas web completos.",
      icon: <FaLaptopCode size={40} className="text-white" />,
      color: "bg-blue-500",
    },
    {
      title: "Bases de Datos",
      description: "Experiencia con MySQL, Firebase y MongoDB.",
      details: "He diseñado bases de datos relacionales y no relacionales, optimizando consultas y asegurando integridad de datos.",
      icon: <FaDatabase size={40} className="text-white" />,
      color: "bg-green-500",
    },
    {
      title: "Trabajo en Equipo",
      description: "Colaboración en proyectos con equipos multidisciplinarios.",
      details: "Experiencia coordinando tareas, participando en reuniones Scrum y asegurando que los proyectos se entreguen a tiempo y con calidad.",
      icon: <FaUsers size={40} className="text-white" />,
      color: "bg-purple-500",
    },
  ];

  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <section id="about" className="py-32 px-6 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12 text-black">Sobre Mí</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => setSelectedCard(card)}
            className={`bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:scale-105 transition-transform cursor-pointer`}
          >
            <div className={`p-4 rounded-full mb-4 ${card.color}`}>
              {card.icon}
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-black">{card.title}</h3>
            <p className="text-gray-700">{card.description}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full relative shadow-2xl">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl font-bold"
              onClick={() => setSelectedCard(null)}
            >
              ×
            </button>
            <h3 className="text-3xl font-bold mb-4">{selectedCard.title}</h3>
            <p className="text-gray-700">{selectedCard.details}</p>
          </div>
        </div>
      )}
    </section>
  );
}
