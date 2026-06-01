export default function VideoHero({ video, title, subtitle }) {
  return (
    <div className="relative h-[80vh] overflow-hidden">
      <video
        src={video}
        autoPlay
        loop
        muted
        className="absolute w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-center">
        <h1 className="text-gold text-4xl tracking-[0.3em] glow">{title}</h1>
        <p className="text-gray-300 mt-4">{subtitle}</p>
      </div>
    </div>
  );
}
