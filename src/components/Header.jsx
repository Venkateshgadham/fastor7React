// src/components/Header.jsx
const Header = () => {
  return (
    <header className="flex items-center justify-between p-4 shadow-md bg-white">
      <div className="flex items-center space-x-2">
        <img
          src="/home-banner.jpg"
          alt="Fastor Logo"
          className="w-10 h-10 object-contain"
        />
        <h1 className="text-2xl font-bold text-gray-800">Fastor</h1>
      </div>
    </header>
  );
};

export default Header;
