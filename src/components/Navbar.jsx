function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold">My App</div>
          <div className="space-x-4">
            <a href="/" className="hover:text-blue-300">Home</a>
            <a href="/about" className="hover:text-blue-300">About</a>
            <a href="/contact" className="hover:text-blue-300">Contact</a>
            <a href="/services" className="hover:text-blue-300">Services</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;