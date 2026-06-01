import car1 from "../assets/cars/car1.jpg";
import car2 from "../assets/cars/car2.jpg";
import car3 from "../assets/cars/car3.jpg";

export default function Gallery() {
  const images = [car1, car2, car3];

  return (
    <section className="min-h-screen bg-black px-6 py-24">
      <h2 className="text-center text-gold text-3xl tracking-[0.3em]">
        GALLERY
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            className="hover:scale-105 transition duration-500"
          />
        ))}
      </div>
    </section>
  );
}
