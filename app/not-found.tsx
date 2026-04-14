import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-display text-8xl md:text-9xl font-bold text-dark-800">
          404
        </h1>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white uppercase tracking-wider mt-4">
          Página no encontrada
        </h2>
        <p className="text-dark-400 mt-4 max-w-md mx-auto">
          Lo sentimos, no pudimos encontrar lo que estabas buscando. 
          Es posible que la página haya sido movida o eliminada.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            href="/"
            className="btn-primary"
          >
            Volver al inicio
          </Link>
          <Link
            href="/category/all"
            className="btn-secondary"
          >
            Ver productos
          </Link>
        </div>
      </div>
    </div>
  );
}
