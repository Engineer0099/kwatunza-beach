import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { databases, appwriteConfig } from '../services/appwrite';
import { Query } from 'appwrite';
import { Calendar, Clock, Tag, ChevronRight, PlusCircle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.bookingsCollectionId,
        [Query.equal('userId', user.$id), Query.orderDesc('$createdAt')]
      );
      setBookings(response.documents);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      // Dummy data for demo
      setBookings([
        { $id: '1', bookingType: 'table', date: '2024-08-24', time: '19:00', numberOfPeople: 2, status: 'approved' },
        { $id: '2', bookingType: 'event', date: '2024-09-15', time: '10:00', numberOfPeople: 4, status: 'pending' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchBookings();
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-emerald-500/20 text-emerald-500';
      case 'rejected': return 'bg-red-500/20 text-red-500';
      default: return 'bg-amber-500/20 text-amber-500';
    }
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Hello, {user?.name?.split(' ')[0] || 'Guest'}</h1>
            <p className="text-[var(--text-muted)]">Track your upcoming beach experiences here.</p>
          </div>
          <Link to="/booking" className="px-6 py-3 rounded-xl bg-[var(--primary)] text-white font-bold flex items-center gap-2 hover:scale-105 transition-all">
            <PlusCircle size={20} /> New Booking
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Stats Summary */}
          <div className="lg:col-span-1 space-y-6">
             <div className="glass-card p-8">
                <h3 className="text-xl font-bold mb-6">Account Overview</h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center p-4 glass rounded-xl">
                      <span className="text-[var(--text-muted)]">Total Bookings</span>
                      <span className="text-2xl font-bold">{bookings.length}</span>
                   </div>
                   <div className="flex justify-between items-center p-4 glass rounded-xl">
                      <span className="text-[var(--text-muted)]">Member Level</span>
                      <span className="text-lg font-bold text-[var(--primary)]">Gold Guest</span>
                   </div>
                </div>
             </div>
             
             <div className="glass-card p-8 bg-gradient-to-br from-[var(--primary)]/10 to-transparent">
                <h3 className="text-xl font-bold mb-4">Need Help?</h3>
                <p className="text-sm text-[var(--text-muted)] mb-6">Our concierge is available 24/7 for our valued members.</p>
                <a href="https://wa.me/+255123456789" target="_blank" className="w-full py-3 glass rounded-xl font-bold flex items-center justify-center gap-2">
                   Contact Concierge
                </a>
             </div>
          </div>

          {/* Bookings List */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-2xl font-bold">Your Bookings</h3>
               <button onClick={fetchBookings} className="p-2 glass rounded-full hover:rotate-180 transition-transform duration-500">
                  <RefreshCw size={18} />
               </button>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1,2,3].map(i => <div key={i} className="h-24 w-full glass rounded-2xl animate-pulse"></div>)}
              </div>
            ) : bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={booking.$id} 
                    className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[var(--primary)]/30"
                  >
                    <div className="flex items-center gap-6">
                      <div className={cn("p-4 rounded-2xl", getStatusColor(booking.status))}>
                        <Calendar size={24} />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold capitalize">{booking.bookingType} Booking</h4>
                        <div className="flex flex-wrap gap-4 mt-1 text-sm text-[var(--text-muted)]">
                          <span className="flex items-center gap-1"><Clock size={14}/> {booking.date} at {booking.time}</span>
                          <span className="flex items-center gap-1"><Tag size={14}/> {booking.numberOfPeople} People</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                       <span className={cn("px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider", getStatusColor(booking.status))}>
                         {booking.status}
                       </span>
                       <button className="p-2 glass rounded-lg hover:text-[var(--primary)]">
                         <ChevronRight size={20} />
                       </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="glass-card py-20 text-center">
                 <p className="text-[var(--text-muted)] mb-8">You haven't made any bookings yet.</p>
                 <Link to="/booking" className="text-[var(--primary)] font-bold decoration-slice underline">Start Your Experience</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
