
import { NavLink } from 'react-router-dom';
import { Home, Clock, BarChart2 } from 'lucide-react';

const Navbar = () => {
  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Timeline', path: '/timeline', icon: <Clock size={18} /> },
    { name: 'Stats', path: '/stats', icon: <BarChart2 size={18} /> },
  ];

  return (
    <nav className="bg-white sticky top-0 z-50 px-12 py-4 flex justify-between items-center shadow-md">
      {/* Brand Logo */}
        <div className="font-bold text-2xl tracking-tight">
            <span className="text-black">Keen</span>
            <span className="text-[#1B4332]">Keeper</span>
        </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                isActive 
                ? 'bg-[#1B4332] text-white shadow-sm' 
                : 'text-slate-500 hover:bg-gray-50'
              }`
            }
          >
            {item.icon} <span>{item.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;