export default function Header() {
  return (
    <header className="bg-gray-900 text-white p-4 flex justify-between items-center fixed w-full top-0 shadow-lg z-50">
      <h1 className="text-xl font-bold">Jose Guadalupe de la Cruz Galicia</h1>
      <nav className="space-x-4">
        <a href="#about" className="hover:text-blue-400">Sobre mí</a>
        <a href="#projects" className="hover:text-blue-400">Proyectos</a>
        <a href="#contact" className="hover:text-blue-400">Contacto</a>
      </nav>
    </header>
  )
}
