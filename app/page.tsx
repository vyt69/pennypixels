import PixelGrid from '../components/PixelGrid';

export default function HomePage() {
  return (
    <section className="h-full">
      <div className="mx-auto max-w-7xl h-full px-4 py-4">
        <div className="mx-auto w-full max-w-[1200px] h-[72vh] sm:h-[76vh] md:h-[80vh] border rounded-xl2 bg-white shadow-soft overflow-hidden">
          <PixelGrid />
        </div>
      </div>
    </section>
  );
}