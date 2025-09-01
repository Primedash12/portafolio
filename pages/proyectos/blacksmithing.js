import Image from "next/image"; 
import Link from "next/link";
import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement('#__next'); // necesario para accesibilidad

export default function Blacksmithing() {
  const images = [
    { src: "/images/login.png", caption: "Pantalla de Login" },
    { src: "/images/menu.png", caption: "Menú Principal" },
    { src: "/images/diseñar.png", caption: "Diseñar Pedido" },
    { src: "/images/productos.png", caption: "Gestión de Productos" },
    { src: "/images/contacto.png", caption: "Sección de Contacto" },
  ];

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (img) => {
    setSelectedImage(img);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-6 text-black text-center">
        🖥️ Blacksmithing Dlc
      </h1>
      <p className="text-center text-black mb-8">
        Sistema web para taller de herrería. Aquí puedes ver algunas capturas de pantalla de la interfaz.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {images.map((img, index) => (
          <div 
            key={index} 
            className="bg-white p-4 rounded-2xl shadow-lg flex flex-col items-center cursor-pointer"
            onClick={() => openModal(img)}
          >
            <div className="w-full h-64 relative mb-4 rounded-lg overflow-hidden">
              <Image
                src={img.src}
                alt={img.caption}
                fill
                className="object-cover"
              />
            </div>
            <span className="px-4 py-2 bg-blue-600 text-white rounded-full text-center font-medium cursor-default">
              {img.caption}
            </span>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Imagen del proyecto"
        className="max-w-3xl mx-auto my-20 bg-white p-6 rounded-2xl outline-none shadow-lg relative"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        {selectedImage && (
          <>
            <Image
              src={selectedImage.src}
              alt={selectedImage.caption}
              width={800}
              height={500}
              className="rounded-lg mb-4"
            />
            <p className="text-center text-gray-700 font-medium mb-4">{selectedImage.caption}</p>
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Cerrar
            </button>
          </>
        )}
      </Modal>

      <div className="text-center">
        <Link
          href="/#projects"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Volver a Proyectos
        </Link>
      </div>
    </div>
  );
}

