import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Mail, MapPin, Award, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import { clubs, Club } from '../data/clubs';

const ClubDetailsPage: React.FC = () => {
  const { clubId } = useParams<{ clubId: string }>();
  const navigate = useNavigate();
  const [club, setClub] = useState<Club | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  
  useEffect(() => {
    // Simulating API call
    setLoading(true);
    setTimeout(() => {
      const foundClub = clubs.find(c => c.id === clubId) || null;
      setClub(foundClub);
      setLoading(false);
    }, 500);
  }, [clubId]);
  
  const goBack = () => {
    navigate('/dashboard');
  };
  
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
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="animate-pulse flex flex-col items-center">
            <div className="h-8 w-48 bg-gray-300 rounded mb-4"></div>
            <div className="h-6 w-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }
  
  if (!club) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Club Not Found</h2>
            <p className="text-gray-600 mb-4">The club you're looking for doesn't exist.</p>
            <button
              onClick={goBack}
              className="btn btn-primary inline-flex items-center"
            >
              <ArrowLeft size={18} className="mr-2" />
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative h-64 md:h-80 lg:h-96">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 to-primary/50 z-10"></div>
          <img 
            src={club.coverImage} 
            alt={club.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end text-white p-8 z-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <button
                onClick={goBack}
                className="mb-4 flex items-center text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft size={18} className="mr-2" />
                Back to Dashboard
              </button>
              <div className="flex items-center mb-3">
                <img 
                  src={club.logo} 
                  alt={`${club.name} Logo`} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-white mr-4"
                />
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-white">{club.name}</h1>
              </div>
              <p className="text-xl text-white/90 max-w-2xl">{club.shortDescription}</p>
            </motion.div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <section className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4 text-primary-dark">About {club.name}</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {club.fullDescription}
                </p>
                
                <h3 className="text-xl font-bold mb-3 text-primary-dark">Achievements</h3>
                <ul className="space-y-2 mb-6">
                  {club.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start">
                      <Award size={18} className="text-primary mt-1 mr-2 flex-shrink-0" />
                      <span className="text-gray-700">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              {/* Gallery Section */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4 text-primary-dark">Gallery</h2>
                <motion.div 
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {club.images.map((image, index) => (
                    <motion.div 
                      key={index} 
                      className="rounded-lg overflow-hidden h-64 bg-gray-100"
                      variants={itemVariants}
                    >
                      <img 
                        src={image} 
                        alt={`${club.name} activity ${index + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </section>
            </motion.div>
            
            {/* Sidebar */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {/* Club Information */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-primary-dark">Club Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Calendar size={18} className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Founded</p>
                      <p className="text-gray-700">{club.foundedYear}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Clock size={18} className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Meeting Schedule</p>
                      <p className="text-gray-700">{club.meetingSchedule}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <MapPin size={18} className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="text-gray-700">{club.location}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Mail size={18} className="text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Contact</p>
                      <p className="text-gray-700">{club.email}</p>
                    </div>
                  </li>
                </ul>
              </section>
              
              {/* Upcoming Events */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-primary-dark">Upcoming Events</h3>
                {club.upcomingEvents.length > 0 ? (
                  <ul className="space-y-4">
                    {club.upcomingEvents.map((event, index) => (
                      <li key={index} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                        <p className="font-medium text-gray-800">{event.title}</p>
                        <div className="flex items-center text-gray-600 mt-1">
                          <Calendar size={14} className="mr-2 text-primary" />
                          <span className="text-sm">{formatDate(event.date)}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-600">No upcoming events at the moment.</p>
                )}
              </section>
              
              {/* Join Club Button */}
              <div className="text-center">
                <button className="btn btn-secondary w-full">
                  Join {club.name}
                </button>
                <p className="mt-2 text-xs text-gray-500">
                  Already a member? <a href="#" className="text-primary hover:underline">Sign in to your club account</a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      
      <footer className="bg-gray-800 text-white py-6 mt-8">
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

export default ClubDetailsPage;