import{Link, Navigate, useNavigate}from"react-router-dom";
import(Link);

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto">
        <div className="flex justify-around items-center">
          <div className="text-xl font-bold">My App</div>
          <div className="space-x-4">
            <Link to="/" className="hover:text-gray-400">Home</Link>
            <Link to="/about" className="hover:text-gray-400">About</Link>
            <Link to="/services" className="hover:text-gray-400">Services</Link>
            <Link to="/contact" className="hover:text-gray-400">Contact</Link>
          </div>
          <button className="bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => navigate('/contact')}>
            Get Info!
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;