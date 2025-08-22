function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white py-12 shadow-lg w-full">
        <div className="w-full max-w-7xl mx-auto px-4 text-center">
            <div className="text-5xl mb-4 text-amber-400">
                <i className="fas fa-robot"></i>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Building AI Agents</h1>
            <p className="text-xl opacity-90">From Concept to Creation - A Comprehensive Guide</p>
        </div>
    </header>
  );
}

export default Header;