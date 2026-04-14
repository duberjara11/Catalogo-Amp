export default function Loading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div className="absolute inset-0 border-4 border-dark-800 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-white rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="text-dark-400 text-sm uppercase tracking-wider">
          Cargando...
        </p>
      </div>
    </div>
  );
}
