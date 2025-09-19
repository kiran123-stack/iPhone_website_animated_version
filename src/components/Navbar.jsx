import { appleImg, bagImg, searchImg } from '../utils';
import { navLists } from '../constants';

const Navbar = () => {
  return (
    <header className="w-full py-5 sm:px-10 px-5">
      <nav className="flex items-center justify-between w-full screen-max-width">
        {/* Left: Logo */}
        <div className="flex items-center">
          <img src={appleImg} alt="Apple" className="h-5 w-auto object-contain" />
        </div>

        {/* Middle: Nav Links */}
        <div className="hidden sm:flex flex-1 justify-center gap-8">
          {navLists.map((nav) => (
            <a
              key={nav}
              href="#"
              className="text-gray-400 text-sm hover:text-white transition-colors"
            >
              {nav}
            </a>
          ))}
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-6">
          <button aria-label="Search" className="flex items-center">
            <img src={searchImg} alt="" className="h-5 w-5 object-contain" />
          </button>
          <button aria-label="Bag" className="flex items-center">
            <img src={bagImg} alt="" className="h-5 w-5 object-contain" />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar;
