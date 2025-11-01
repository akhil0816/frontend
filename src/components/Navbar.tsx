import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, User, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const menuVariants = {
    closed: { opacity: 0, y: -20, display: 'none' },
    open: { opacity: 1, y: 0, display: 'block' }
  };

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="MLRIT Logo" 
              className="h-10 w-auto mr-3 rounded-full"
            />
            <span className="font-serif text-xl font-bold">MLRIT</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center">
              <span className="mr-2">{user?.name}</span>
              <div className="relative">
                <button 
                  onClick={toggleMenu}
                  className="flex items-center space-x-1 focus:outline-none"
                >
                  <User size={20} />
                  <ChevronDown size={16} className={`transform transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <motion.div 
                  initial="closed"
                  animate={isMenuOpen ? "open" : "closed"}
                  variants={menuVariants}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10"
                >
                  <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-gray-500">{user?.email}</p>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <LogOut size={16} className="mr-2" />
                    Sign out
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
          
          <button 
            className="md:hidden focus:outline-none"
            onClick={toggleMenu}
          >
            <Menu size={24} />
          </button>
        </div>
        
        {/* Mobile menu */}
        <motion.div 
          initial="closed"
          animate={isMenuOpen ? "open" : "closed"}
          variants={menuVariants}
          transition={{ duration: 0.2 }}
          className="md:hidden mt-3"
        >
          <div className="bg-primary-dark rounded-md p-3">
            <div className="mb-3 pb-2 border-b border-blue-800">
              <p className="font-medium">{user?.name}</p>
              <p className="text-sm text-blue-200">{user?.email}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center w-full text-left py-2 text-sm"
            >
              <LogOut size={16} className="mr-2" />
              Sign out
            </button>
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Navbar;