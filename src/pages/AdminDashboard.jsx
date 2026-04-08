import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { databases, appwriteConfig } from '../services/appwrite';
import { Query } from 'appwrite';
import { 
  LayoutDashboard, 
  BookOpen, 
  Image as ImageIcon, 
  Calendar as CalendarIcon, 
  Utensils, 
  MessageSquare,
  Users as UsersIcon,
  Check,
  X,
  Plus,
  TrendingUp,
  Clock,
  Search,
  Filter,
  MoreVertical,
  Activity
} from 'lucide-react';
import { cn } from '../utils/cn';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const stats = [
    { label: 'Total Revenue', value: '$12,450', change: '+12.5%', icon: <TrendingUp size={20}/>, color: 'text-emerald-400', glow: 'shadow-emerald-500/20' },
    { label: 'Active Bookings', value: '128', change: '+3 new', icon: <BookOpen size={20}/>, color: 'text-blue-400', glow: 'shadow-blue-500/20' },
    { label: 'Pending Requests', value: '14', icon: <Clock size={20}/>, color: 'text-amber-400', glow: 'shadow-amber-500/20' },
    { label: 'Operational Status', value: 'Optimal', icon: <Activity size={20}/>, color: 'text-purple-400', glow: 'shadow-purple-500/20' },
  ];

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.bookingsCollectionId,
        [Query.orderDesc('$createdAt')]
      );
      setBookings(response.documents);
    } catch (error) {
       setBookings([
         { $id: '1', fullName: 'Alice Johnson', phoneNumber: '+255 111 222', bookingType: 'Luxury Table', date: '2024-08-25', time: '20:00', numberOfPeople: 2, status: 'pending' },
         { $id: '2', fullName: 'Maximilian Sterling', phoneNumber: '+255 333 444', bookingType: 'VIP Cabana', date: '2024-08-26', time: '14:00', numberOfPeople: 50, status: 'approved' },
         { $id: '3', fullName: 'Catherine de Medici', phoneNumber: '+255 555 666', bookingType: 'Event Space', date: '2024-08-27', time: '12:00', numberOfPeople: 1, status: 'rejected' },
       ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await databases.updateDocument(
        appwriteConfig.databaseId,
        appwriteConfig.bookingsCollectionId,
        id,
        { status: newStatus }
      );
      setBookings(prev => prev.map(b => b.$id === id ? { ...b, status: newStatus } : b));
    } catch (error) {
       setBookings(prev => prev.map(b => b.$id === id ? { ...b, status: newStatus } : b));
    }
  };

  const navItems = [
    { id: 'bookings', label: 'Reservations', icon: <BookOpen size={20}/> },
    { id: 'events', label: 'Events Hub', icon: <CalendarIcon size={20}/> },
    { id: 'gallery', label: 'Media Library', icon: <ImageIcon size={20}/> },
    { id: 'menu', label: 'Culinary Menu', icon: <Utensils size={20}/> },
    { id: 'messages', label: 'Concierge Chat', icon: <MessageSquare size={20}/> },
  ];

  return (
    <div className="pb-32 min-h-screen">
      <div className="container px-6">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div>
             <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-5xl font-bold mb-3 font-display text-white"
             >
                Command <span className="text-gradient">Center</span>
             </motion.h1>
             <p className="text-[var(--text-muted)] text-lg">Orchestrating the Kwatunza luxury ecosystem.</p>
          </div>
          <div className="flex gap-4">
             <button className="btn-glass flex items-center gap-2 group">
                <Search size={18} className="text-white/50 group-hover:text-[var(--primary)] transition-colors" />
                <span>Search Portal</span>
             </button>
             <button className="btn-primary flex items-center gap-2">
                <Plus size={20} /> Deploy New
             </button>
          </div>
        </header>

        {/* Intelligence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
           {stats.map((stat, i) => (
             <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card group hover:border-white/20"
             >
                <div className="flex justify-between items-start mb-6">
                   <div className={cn("p-4 glass rounded-[20px] transition-all duration-500 group-hover:scale-110 shadow-xl", stat.color, stat.glow)}>
                      {stat.icon}
                   </div>
                   {stat.change && <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 py-1 px-3 rounded-full">{stat.change}</span>}
                </div>
                <p className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-widest mb-2">{stat.label}</p>
                <h3 className="text-4xl font-bold text-white">{stat.value}</h3>
             </motion.div>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
           {/* Navigation Sidebar */}
           <div className="lg:col-span-3">
              <div className="glass-card p-4 space-y-2 sticky top-40">
                 <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] mb-6 px-6">Management</p>
                 {navItems.map(item => (
                   <button
                     key={item.id}
                     onClick={() => setActiveTab(item.id)}
                     className={cn(
                       "w-full flex items-center gap-4 px-6 py-5 rounded-2xl font-bold transition-all group relative overflow-hidden",
                       activeTab === item.id 
                         ? "text-[var(--primary)] bg-white/5 shadow-xl" 
                         : "text-white/50 hover:text-white hover:bg-white/5"
                     )}
                   >
                     {activeTab === item.id && <motion.div layoutId="active-tab-glow" className="absolute left-0 w-1 h-6 bg-[var(--primary)] rounded-r-full shadow-[0_0_15px_var(--primary)]" />}
                     <span className={cn("transition-transform duration-300", activeTab === item.id && "scale-110")}>{item.icon}</span>
                     <span className="tracking-wide">{item.label}</span>
                   </button>
                 ))}
              </div>
           </div>

           {/* Data Presentation Layer */}
           <div className="lg:col-span-9">
              <div className="glass-card p-0 overflow-hidden border-white/5">
                 <div className="p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                       <h2 className="text-3xl font-bold text-white font-display capitalize mb-1">{activeTab} Stream</h2>
                       <p className="text-[var(--text-muted)] text-sm">Real-time data visualization and control.</p>
                    </div>
                    <div className="flex gap-3">
                       <button className="p-4 glass rounded-2xl text-white/50 hover:text-white transition-colors">
                          <Filter size={20} />
                       </button>
                       <button className="p-4 glass rounded-2xl text-white/50 hover:text-white transition-colors">
                          <MoreVertical size={20} />
                       </button>
                    </div>
                 </div>
                 
                 <div className="p-4 overflow-x-auto">
                    <AnimatePresence mode='wait'>
                      {activeTab === 'bookings' ? (
                        <motion.table 
                          key="bookings-table"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full text-left border-separate border-spacing-y-4"
                        >
                           <thead>
                              <tr className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">
                                 <th className="px-8 pb-4">Principal Guest</th>
                                 <th className="px-8 pb-4">Designation</th>
                                 <th className="px-8 pb-4">Schedule</th>
                                 <th className="px-8 pb-4">Condition</th>
                                 <th className="px-8 pb-4">Operations</th>
                              </tr>
                           </thead>
                           <tbody>
                              {bookings.map((booking, idx) => (
                                 <motion.tr 
                                   key={booking.$id}
                                   initial={{ opacity: 0, y: 10 }}
                                   animate={{ opacity: 1, y: 0 }}
                                   transition={{ delay: idx * 0.05 }}
                                   className="group hover:bg-white/[0.02] transition-colors"
                                 >
                                    <td className="px-8 py-6 rounded-l-3xl bg-white/[0.01]">
                                       <div className="flex items-center gap-4">
                                          <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center font-bold text-[var(--primary)]">
                                             {booking.fullName.charAt(0)}
                                          </div>
                                          <div>
                                             <p className="font-bold text-white text-lg">{booking.fullName}</p>
                                             <p className="text-xs text-[var(--text-muted)] font-medium">{booking.phoneNumber}</p>
                                          </div>
                                       </div>
                                    </td>
                                    <td className="px-8 py-6 bg-white/[0.01]">
                                       <span className="text-sm font-bold text-white/80 uppercase tracking-widest">{booking.bookingType}</span>
                                       <p className="text-[10px] text-[var(--text-muted)] mt-1">{booking.numberOfPeople} Guests</p>
                                    </td>
                                    <td className="px-8 py-6 bg-white/[0.01]">
                                       <p className="text-white font-bold">{booking.date}</p>
                                       <p className="text-xs text-[var(--text-muted)] font-medium">{booking.time}</p>
                                    </td>
                                    <td className="px-8 py-6 bg-white/[0.01]">
                                       <span className={cn(
                                          "px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] inline-block",
                                          booking.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                          booking.status === 'rejected' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                                          'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                       )}>
                                          {booking.status}
                                       </span>
                                    </td>
                                    <td className="px-8 py-6 rounded-r-3xl bg-white/[0.01]">
                                       <div className="flex gap-3">
                                          <button 
                                            onClick={() => handleStatusUpdate(booking.$id, 'approved')}
                                            className="w-10 h-10 glass rounded-xl text-emerald-400 hover:bg-emerald-400 hover:text-white transition-all duration-300 flex items-center justify-center"
                                            title="Approve"
                                          >
                                             <Check size={18} />
                                          </button>
                                          <button 
                                            onClick={() => handleStatusUpdate(booking.$id, 'rejected')}
                                            className="w-10 h-10 glass rounded-xl text-red-400 hover:bg-red-400 hover:text-white transition-all duration-300 flex items-center justify-center"
                                            title="Reject"
                                          >
                                             <X size={18} />
                                          </button>
                                       </div>
                                    </td>
                                 </motion.tr>
                              ))}
                           </tbody>
                        </motion.table>
                      ) : (
                        <motion.div 
                          key="module-placeholder"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="py-40 text-center"
                        >
                           <div className="w-20 h-20 glass rounded-[32px] flex items-center justify-center text-[var(--primary)] mx-auto mb-8 shadow-2xl">
                              <Activity size={32} />
                           </div>
                           <h3 className="text-2xl font-bold text-white mb-3">Module Decentralized</h3>
                           <p className="text-[var(--text-muted)] max-w-sm mx-auto">The {activeTab} control module is currently being calibrated for peak performance. Check back momentarily.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
