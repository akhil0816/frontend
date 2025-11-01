import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, BookOpen, Users, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type UserRole = 'admin' | 'student' | 'clubMember';

interface LoginForm {
  email: string;
  password: string;
  role: UserRole;
}

const LoginPage: React.FC = () => {
  const [form, setForm] = useState<LoginForm>({
    email: '',
    password: '',
    role: 'student' // Default role
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  
  const handleRoleChange = (role: UserRole) => {
    setForm({
      ...form,
      role
    });
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.email || !form.password) {
      setError('Please enter both email and password');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const success = await login(form.email, form.password, form.role);
      
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };
  
  // For demo purposes, provide suggested emails
  const getSuggestedEmail = () => {
    switch (form.role) {
      case 'admin':
        return 'admin@mlrit.edu';
      case 'student':
        return 'student@mlrit.edu';
      case 'clubMember':
        return 'camera@mlrit.edu (or any club name@mlrit.edu)';
      default:
        return '';
    }
  };
  
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } }
  };
  
  const roleButtonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.98, transition: { duration: 0.1 } },
    selected: { backgroundColor: '#1E3A8A', color: '#FFFFFF' },
    unselected: { backgroundColor: '#F3F4F6', color: '#374151' }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 flex items-center justify-center p-4"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <div className="w-full max-w-5xl grid md:grid-cols-2 shadow-xl rounded-xl overflow-hidden">
        <div className="hidden md:block relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 to-primary/50 z-10"></div>
          <img 
            src="https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="MLRIT Campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8 z-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h1 className="text-4xl font-serif font-bold mb-2 text-white">MLRIT</h1>
              <p className="text-xl font-serif mb-6 text-white">Marri Laxman Reddy Institute of Technology</p>
              <p className="text-white/90 mb-8">Empowering students through knowledge, innovation, and excellence.</p>
            </motion.div>
          </div>
        </div>
        
        <div className="bg-white p-8 md:p-12 flex flex-col justify-center">
          <div className="text-center mb-8 md:hidden">
            <h1 className="text-3xl font-serif font-bold mb-2 text-primary-dark">MLRIT</h1>
            <p className="text-lg font-serif text-gray-600">Marri Laxman Reddy Institute of Technology</p>
          </div>
          
          <h2 className="text-2xl font-bold mb-6 text-center">Log in to your account</h2>
          
          <div className="mb-8">
            <p className="text-sm text-gray-600 mb-3 text-center">Select your role:</p>
            <div className="grid grid-cols-3 gap-3">
              <motion.button
                type="button"
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${form.role === 'admin' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => handleRoleChange('admin')}
                variants={roleButtonVariants}
                animate={form.role === 'admin' ? 'selected' : 'unselected'}
                whileHover="hover"
                whileTap="tap"
              >
                <User className="mb-1" size={20} />
                <span className="text-sm">Admin</span>
              </motion.button>
              
              <motion.button
                type="button"
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${form.role === 'student' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => handleRoleChange('student')}
                variants={roleButtonVariants}
                animate={form.role === 'student' ? 'selected' : 'unselected'}
                whileHover="hover"
                whileTap="tap"
              >
                <BookOpen className="mb-1" size={20} />
                <span className="text-sm">Student</span>
              </motion.button>
              
              <motion.button
                type="button"
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${form.role === 'clubMember' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => handleRoleChange('clubMember')}
                variants={roleButtonVariants}
                animate={form.role === 'clubMember' ? 'selected' : 'unselected'}
                whileHover="hover"
                whileTap="tap"
              >
                <Users className="mb-1" size={20} />
                <span className="text-sm">Club Member</span>
              </motion.button>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Your email address"
              />
            </div>
            
            <div className="mb-2">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Your password"
              />
            </div>
            
            <div className="text-sm text-gray-500 mb-4">
              For demo: use email {getSuggestedEmail()} with any password
            </div>
            
            {error && (
              <div className="mb-4 text-error text-sm p-2 bg-red-50 border border-red-100 rounded">
                {error}
              </div>
            )}
            
            <button
              type="submit"
              className="btn btn-primary w-full flex items-center justify-center"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="animate-spin mr-2\" size={20} />
              ) : (
                <ArrowRight className="mr-2" size={20} />
              )}
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginPage;