import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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
  Plus
} from 'lucide-react';
import { cn } from '../utils/cn';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stats mock
  const stats = [
    { label: 'Total Bookings', value: '128', icon: <BookOpen fill="currentColor"/>, color: 'text-blue-400' },
    { label: 'Total Revenue', value: '$12,450', icon: <Tag fill="currentColor"/>, color: 'text-emerald-400' },
    { label: 'Pending Bookings', value: '14', icon: <Clock fill="currentColor"/>, color: 'text-amber-400' },
    { label: 'Unread Messages', value: '3', icon: <MessageSquare fill="currentColor"/>, color: 'text-red-400' },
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
       // Dummy for demo
       setBookings([
         { $id: '1', fullName: 'Alice Johnson', phoneNumber: '+255111222', bookingType: 'table', date: '2024-08-25', time: '20:00', numberOfPeople: 2, status: 'pending' },
         { $id: '2', fullName: 'Bob Smith', phoneNumber: '+255333444', bookingType: 'event', date: '2024-08-26', time: '14:00', numberOfPeople: 50, status: 'approved' },
         { $id: '3', fullName: 'Charlie Brown', phoneNumber: '+255555666', bookingType: 'room', date: '2024-08-27', time: '12:00', numberOfPeople: 1, status: 'rejected' },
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
       // Demo update
       setBookings(prev => prev.map(b => b.$id === id ? { ...b, status: newStatus } : b));
    }
  };

  const navItems = [
    { id: 'bookings', label: 'Bookings', icon: <BookOpen size={20}/> },
    { id: 'events', label: 'Events', icon: <CalendarIcon size={20}/> },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon size={20}/> },
    { id: 'menu', label: 'Menu', icon: <Utensils size={20}/> },
    { id: 'messages', label: 'Messages', icon: <MessageSquare size={20}/> },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
          <p className="text-[var(--text-muted)]">Control and manage the Kwatunza ecosystem.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
           {stats.map((stat, i) => (
             <div key={i} className="glass-card p-6 flex items-center gap-6">
                <div className={cn("p-4 glass rounded-2xl", stat.color)}>
                  {stat.icon}
                </div>
                <div>
                   <p className="text-sm text-[var(--text-muted)] mb-1">{stat.label}</p>
                   <h3 className="text-2xl font-bold">{stat.value}</h3>
                </div>
             </div>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
           {/* Sidebar */}
           <div className="lg:col-span-1">
             <div className="glass-card p-4 space-y-2">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold transition-all",
                      activeTab === item.id ? "bg-[var(--primary)] text-white" : "hover:bg-white/5"
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
             </div>
           </div>

           {/* Content */}
           <div className="lg:col-span-3">
              <div className="glass-card p-0 overflow-hidden">
                 <div className="p-8 border-b border-[var(--glass-border)] flex items-center justify-between">
                    <h2 className="text-2xl font-bold capitalize">{activeTab} Management</h2>
                    <button className="px-4 py-2 glass rounded-lg text-sm flex items-center gap-2 hover:bg-white/10">
                       <Plus size={16} /> Add New
                    </button>
                 </div>
                 
                 <div className="p-4 overflow-x-auto">
                    {activeTab === 'bookings' ? (
                       <table className="w-full text-left">
                          <thead>
                             <tr className="text-[var(--text-muted)] text-sm border-b border-[var(--glass-border)]">
                                <th className="p-4">Customer</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Date/Time</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--glass-border)]">
                             {bookings.map(booking => (
                                <tr key={booking.$id} className="hover:bg-white/5 text-sm">
                                   <td className="p-4">
                                      <p className="font-bold">{booking.fullName}</p>
                                      <p className="text-xs text-[var(--text-muted)]">{booking.phoneNumber}</p>
                                   </td>
                                   <td className="p-4 capitalize">{booking.bookingType}</td>
                                   <td className="p-4">
                                      <p>{booking.date}</p>
                                      <p className="text-xs text-[var(--text-muted)]">{booking.time}</p>
                                   </td>
                                   <td className="p-4">
                                      <span className={cn(
                                         "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                         booking.status === 'approved' ? 'bg-emerald-500/20 text-emerald-500' :
                                         booking.status === 'rejected' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'
                                      )}>
                                         {booking.status}
                                      </span>
                                   </td>
                                   <td className="p-4">
                                      <div className="flex gap-2">
                                         <button 
                                           onClick={() => handleStatusUpdate(booking.$id, 'approved')}
                                           className="p-2 bg-emerald-500/20 text-emerald-500 rounded-lg hover:bg-emerald-500 hover:text-white transition-colors"
                                         >
                                            <Check size={16} />
                                         </button>
                                         <button 
                                           onClick={() => handleStatusUpdate(booking.$id, 'rejected')}
                                           className="p-2 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                                         >
                                            <X size={16} />
                                         </button>
                                      </div>
                                   </td>
                                </tr>
                             ))}
                          </tbody>
                       </table>
                    ) : (
                       <div className="py-20 text-center text-[var(--text-muted)]">
                          Module for {activeTab} is coming soon.
                       </div>
                    )}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
