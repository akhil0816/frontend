import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { events } from '../data/events';
import { clubs } from '../data/clubs';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Welcome Banner */}
        <div className="bg-primary-dark text-white">
          <div className="container mx-auto px-4 py-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl font-serif font-bold">Welcome, {user?.name}</h1>
              <p className="mt-2 text-blue-200">
                {user?.role === 'admin' && 'Access and manage all college resources and information.'}
                {user?.role === 'student' && 'Explore campus activities and join your favorite clubs.'}
                {user?.role === 'clubMember' && 'Manage your club activities and connect with members.'}
              </p>
            </motion.div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-8">
          {/* Ongoing Events Section */}
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Ongoing Events</h2>
              <button className="text-primary hover:text-primary-dark text-sm font-medium flex items-center">
                View all events <ExternalLink size={16} className="ml-1" />
              </button>
            </div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {events.map((event) => (
                <motion.div 
                  key={event.id} 
                  className="card overflow-hidden"
                  variants={itemVariants}
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-2 text-primary-dark">{event.title}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <Calendar size={16} className="mr-2 text-primary" />
                      <span className="text-sm">{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-2">
                      <Clock size={16} className="mr-2 text-primary" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin size={16} className="mr-2 text-primary" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <p className="text-gray-700 mb-4 line-clamp-2">{event.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Organized by: {event.organizer}</span>
                      {event.registrationLink && (
                        <a 
                          href={event.registrationLink} 
                          className="btn btn-primary text-sm py-1"
                        >
                          Register
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>
          
          {/* Clubs Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Campus Clubs</h2>
            
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {clubs.map((club) => (
                <motion.div 
                  key={club.id} 
                  className="card group cursor-pointer hover:shadow-xl"
                  variants={itemVariants}
                >
                  <Link to={`/club/${club.id}`} className="block">
                    <div className="h-40 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent z-10"></div>
                      <img 
                        src={club.coverImage} 
                        alt={club.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute bottom-0 left-0 p-4 z-20">
                        <h3 className="text-xl font-bold text-white">{club.name}</h3>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {club.shortDescription}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Founded: {club.foundedYear}</span>
                        <span className="text-primary text-sm font-medium group-hover:text-primary-dark">
                          View details →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </section>
        </div>
      </main>
      
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="font-serif text-lg mb-2">MLRIT - Marri Laxman Reddy Institute of Technology</p>
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} MLRIT. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DashboardPage;