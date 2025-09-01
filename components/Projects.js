import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      title: "📱 Super Liga",
      description: "App móvil de gestión de ligas de fútbol con Firebase.",
      link: "https://youtu.be/n7iZZJzU954",
    },
    {
      title: "🖥️ Blacksmithing Dlc",
      description: "Sistema web para taller de herrería.",
      link: "/proyectos/blacksmithing",
    },
    {
      title: "🖥️ Tecnomatica del sureste",
      description: "Sistema web CRUD para la administración de consumibles y reparaciones",
      link: "/proyectos/tecnomatica",
    },
  ];

  return (
    <section id="projects" className="py-16 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8 text-black">Mis Proyectos</h2>
      <div className="grid md:grid-cols-3 gap-6 px-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-semibold mb-2 text-black">{project.title}</h3>
              <p className="text-black mb-4">{project.description}</p>
            </div>
            <Link
              href={project.link}
              className="mt-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center inline-block"
            >
              Ver Proyecto
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
