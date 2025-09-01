import Image from "next/image";

export default function Hero() {
  const skills = [
    { name: "HTML", color: "bg-orange-500" },
    { name: "CSS", color: "bg-blue-500" },
    { name: "JavaScript", color: "bg-yellow-400" },
    { name: "PHP", color: "bg-purple-600" },
    { name: "React", color: "bg-gray-900" },
    { name: "Angular", color: "bg-yellow-600" },
    { name: "MySQL", color: "bg-blue-700" },
  ];

  const skillsLoop = [...skills, ...skills];

  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white">
      <div className="flex flex-col md:flex-row items-center justify-center py-32 md:py-48 px-6">
        {/* Foto */}
        <div className="w-48 h-48 relative mb-8 md:mb-0 md:mr-12 rounded-full overflow-hidden shadow-lg flex-shrink-0">
          <Image
            src="/images/perfil4.jpg"
            alt="Foto de Jose"
            fill
            className="object-cover"
          />
        </div>

        {/* Texto y carrusel */}
        <div className="text-center md:text-left flex flex-col items-center md:items-start w-full">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">Hola, soy José</h1>
          <p className="text-gray-700 mb-8 max-w-lg text-lg md:text-xl">
            Soy desarrollador Full Stack con experiencia en aplicaciones web y móviles,
            siempre buscando aprender nuevas tecnologías y mejorar mis proyectos.
          </p>

          {/* Carrusel infinito */}
          <div className="overflow-hidden w-full">
            <div className="flex animate-slide whitespace-nowrap">
              {skillsLoop.map((skill, index) => (
                <span
                  key={index}
                  className={`px-4 py-2 rounded-full text-white font-semibold mr-4 flex-shrink-0 ${skill.color}`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Curva SVG para transición */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-full h-24 md:h-32" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="#f9fafb"
            d="M0,64L48,74.7C96,85,192,107,288,144C384,181,480,235,576,245.3C672,256,768,224,864,208C960,192,1056,192,1152,192C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <style jsx>{`
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-slide {
          display: inline-flex;
          animation: slide 15s linear infinite;
        }
      `}</style>
    </section>
  );
}
