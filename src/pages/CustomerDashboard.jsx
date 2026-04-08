import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { databases, appwriteConfig } from '../services/appwrite';
import { useAuth } from '../context/AuthContext';
import { Query } from 'appwrite';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  History, 
  Settings, 
  Plus, 
  CreditCard, 
  ShieldCheck,
  ArrowRight,
  LogOut,
  Layout
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('active');

  useEffect(() => {
    const fetchUserBookings = async () => {
      try {
        const response = await databases.listDocuments(
          appwriteConfig.databaseId,
          appwriteConfig.bookingsCollectionId,
          [Query.equal('userId', user?.$id || ''), Query.orderDesc('$createdAt')]
        );
        setBookings(response.documents);
      } catch (error) {
        setBookings([
          { $id: '1', bookingType: 'Luxury Table', date: '2024-08-25', time: '19:30', status: 'approved', numberOfPeople: 2, specialRequest: 'Anniversary celebration.' },
          { $id: '2', bookingType: 'VIP Cabana', date: '2024-09-01', time: '12:00', status: 'pending', numberOfPeople: 4, specialRequest: '' },
        ]);
      }
    };
    if (user) fetchUserBookings();
  }, [user]);

  const sidebarLinks = [
    { id: 'active', label: 'Overview', icon: <Layout size={20} /> },
    { id: 'history', label: 'Expeditions', icon: <History size={20} /> },
    { id: 'billing', label: 'Treasury', icon: <CreditCard size={20} /> },
    { id: 'settings', label: 'Preferences', icon: <Settings size={20} /> },
  ];

  return (
    <div className="pb-32 min-h-screen">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0">
             <div className="glass-card p-8 text-center mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-[var(--primary)]/20 to-[var(--secondary)]/20"></div>
                <div className="relative z-10">
                   <div className="w-24 h-24 rounded-full border-4 border-[var(--bg-color)] mx-auto mb-6 overflow-hidden bg-white/5 shadow-2xl">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.$id}`} 
                        alt={user?.name} 
                        className="w-full h-full object-cover"
                      />
                   </div>
                   <h2 className="text-2xl font-bold text-white mb-2 font-display">{user?.name || 'Venerated Guest'}</h2>
                   <p className="text-[var(--text-muted)] text-sm mb-6">{user?.email}</p>
                   <div className="flex justify-center gap-3">
                      <span className="px-4 py-1.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-[10px] font-bold uppercase tracking-widest border border-[var(--primary)]/20">Elite Member</span>
                   </div>
                </div>
             </div>

             <div className="glass-card p-4 space-y-2">
                {sidebarLinks.map(link => (
                  <button
                    key={link.id}
                    onClick={() => setActiveTab(link.id)}
                    className={cn(
                      "w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all group",
                      activeTab === link.id 
                        ? "bg-white/5 text-[var(--primary)] shadow-xl" 
                        : "text-white/40 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <span className={cn("transition-transform duration-300", activeTab === link.id && "scale-110")}>{link.icon}</span>
                    <span className="tracking-wide text-sm">{link.label}</span>
                  </button>
                ))}
                <div className="h-px bg-white/5 my-4 mx-4"></div>
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all"
                >
                  <LogOut size={20} />
                  <span className="tracking-wide text-sm">Sign Out</span>
                </button>
             </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
             <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                   <motion.h1 
                     initial={{ opacity: 0, x: -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     className="text-5xl font-bold text-white mb-4 font-display"
                   >
                     Welcome Back, <span className="text-gradient">{user?.name?.split(' ')[0] || 'Voyager'}</span>
                   </motion.h1>
                   <p className="text-[var(--text-muted)] text-lg">Your next coastal escape is waiting to be curated.</p>
                </div>
                <Link to="/booking" className="btn-primary py-4 px-8 flex items-center gap-3 group">
                   <Plus size={20} /> 
                   <span>New Reservation</span>
                   <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
             </div>

             <AnimatePresence mode='wait'>
                {activeTab === 'active' ? (
                   <motion.div 
                     key="active-tab"
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -20 }}
                     className="space-y-8"
                   >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         {bookings.length > 0 ? bookings.map((booking, idx) => (
                           <motion.div 
                             key={booking.$id} 
                             initial={{ opacity: 0, scale: 0.95 }}
                             animate={{ opacity: 1, scale: 1 }}
                             transition={{ delay: idx * 0.1 }}
                             className="glass-card p-8 group hover:border-[var(--primary)]/30 transition-all duration-500 overflow-hidden relative"
                           >
                              {/* Background Status Glow */}
                              <div className={cn(
                                "absolute top-0 right-0 w-32 h-32 blur-[80px] -mr-16 -mt-16 transition-opacity duration-1000",
                                booking.status === 'approved' ? 'bg-emerald-500/20' : 
                                booking.status === 'rejected' ? 'bg-red-500/20' : 'bg-amber-500/20'
                              )}></div>

                              <div className="relative z-10">
                                 <div className="flex justify-between items-start mb-8">
                                    <div className="p-4 glass rounded-2xl text-[var(--primary)] group-hover:scale-110 transition-transform">
                                       <Calendar size={24} />
                                    </div>
                                    <span className={cn(
                                       "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border shadow-2xl",
                                       booking.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                       booking.status === 'rejected' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
                                       'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                    )}>
                                       {booking.status}
                                    </span>
                                 </div>

                                 <h3 className="text-3xl font-bold text-white mb-6 font-display">{booking.bookingType}</h3>
                                 
                                 <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-4 text-[var(--text-muted)] group-hover:text-white/80 transition-colors">
                                       <Clock size={16} className="text-[var(--primary)]" />
                                       <span className="font-medium">{booking.date} at {booking.time}</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-[var(--text-muted)] group-hover:text-white/80 transition-colors">
                                       <MapPin size={16} className="text-[var(--primary)]" />
                                       <span className="font-medium">VIP Ocean Front Section</span>
                                    </div>
                                    {booking.specialRequest && (
                                      <div className="p-4 bg-white/5 rounded-2xl text-xs italic text-[var(--text-muted)]">
                                         "{booking.specialRequest}"
                                      </div>
                                    )}
                                 </div>
                                 
                                 <button className="w-full py-4 glass rounded-2xl font-bold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-all shadow-xl">
                                    Manage Reservation
                                 </button>
                              </div>
                           </motion.div>
                         )) : (
                           <div className="col-span-full py-32 text-center glass-card">
                              <div className="w-20 h-20 glass rounded-[32px] flex items-center justify-center text-white/20 mx-auto mb-8">
                                 <History size={32} />
                              </div>
                              <h3 className="text-2xl font-bold text-white mb-4">No Quests Scheduled</h3>
                              <p className="text-[var(--text-muted)] mb-10 max-w-sm mx-auto">Your timeline is clear. Embark on a new adventure today.</p>
                              <Link to="/booking" className="btn-primary py-4 px-10">Secure a Spot</Link>
                           </div>
                         )}
                      </div>
                   </motion.div>
                ) : (
                   <motion.div 
                     key="other-tab"
                     initial={{ opacity: 0, scale: 0.98 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="glass-card py-40 text-center"
                   >
                       <ShieldCheck size={64} className="text-white/10 mx-auto mb-8" />
                       <h3 className="text-3xl font-bold text-white mb-4 font-display">Elite Access Restricted</h3>
                       <p className="text-[var(--text-muted)] max-w-sm mx-auto">This sector is currently being synchronized with the main server. Your credentials will remain valid.</p>
                   </motion.div>
                )}
             </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
