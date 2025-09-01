export default function HomePage() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto max-w-screen-xl px-4 py-32 lg:flex lg:h-screen lg:items-center">
        <div className="mx-auto max-w-3xl text-center">
          {/* --- TU TÍTULO PRINCIPAL --- */}
          <h1 className="bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl">
            Entiende a tus Usuarios.
            <span className="sm:block"> Diseña Mejores Experiencias. </span>
          </h1>

          {/* --- TU DESCRIPCIÓN --- */}
          <p className="mx-auto mt-4 max-w-xl sm:text-xl/relaxed">
            Hola, soy [Tu Nombre]. Un diseñador de interfaces y experiencias de usuario apasionado por crear productos digitales intuitivos y atractivos.
          </p>

          {/* --- TUS BOTONES (LLAMADAS A LA ACCIÓN) --- */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              className="block w-full rounded border border-blue-600 bg-blue-600 px-12 py-3 text-sm font-medium text-white hover:bg-transparent hover:text-white focus:outline-none focus:ring active:text-opacity-75 sm:w-auto"
              href="#"
            >
              Ver mis proyectos
            </a>

            <a
              className="block w-full rounded border border-blue-600 px-12 py-3 text-sm font-medium text-white hover:bg-blue-600 focus:outline-none focus:ring active:bg-blue-500 sm:w-auto"
              href="#"
            >
              Sobre mí
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}