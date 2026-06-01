export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-gray-400 py-12 text-center">
      <h3 className="text-gold tracking-widest">TORQE AUTOMOTIVE</h3>
      <p className="mt-3 text-sm">
        Premium Garage · Modifications · Dealership
      </p>
      <p className="mt-2 text-xs">
        © {new Date().getFullYear()} TORQE Automotive
      </p>
    </footer>
  );
}
