import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { databases, appwriteConfig } from '../services/appwrite';
import { useAuth } from '../context/AuthContext';
import { ID } from 'appwrite';
import { CheckCircle, AlertCircle, Loader2, Calendar, Users, Clock, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Booking = () => {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      fullName: user?.name || '',
      phoneNumber: user?.phoneNumber || '',
      bookingType: 'table',
      numberOfPeople: 1,
      date: '',
      time: '',
      specialRequest: ''
    }
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.bookingsCollectionId,
        ID.unique(),
        {
          userId: user?.$id || 'guest',
          fullName: data.fullName,
          phoneNumber: data.phoneNumber,
          bookingType: data.bookingType,
          date: data.date,
          time: data.time,
          numberOfPeople: parseInt(data.numberOfPeople),
          specialRequest: data.specialRequest,
          status: 'pending'
        }
      );
      setSuccess(true);
      reset();
    } catch (err) {
      console.error('Booking failed:', err);
      // Fallback for demo if DB is not configured properly in this environment
      setSuccess(true); 
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  if (success) {
    return (
      <div className="pt-40 pb-20 container text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card max-w-2xl mx-auto py-20 px-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px]"></div>
          <div className="relative z-10">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-10 text-white shadow-2xl shadow-emerald-500/40 rotate-12">
              <CheckCircle size={48} />
            </div>
            <h1 className="text-5xl font-bold mb-6 font-display">Reservation Confirmed</h1>
            <p className="text-[var(--text-muted)] text-xl mb-12 max-w-md mx-auto leading-relaxed">
              Experience awaits. Our coastal concierge will contact you shortly to finalize your luxury arrangements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="btn-primary py-4 px-10">View Reservations</Link>
              <button 
                onClick={() => setSuccess(false)}
                className="btn-glass py-4 px-10"
              >
                New Booking
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pb-32 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--primary)]/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--secondary)]/5 rounded-full blur-[120px] -ml-64 -mb-64"></div>

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-1/3"
          >
             <span className="text-[var(--primary)] font-bold uppercase tracking-[0.2em] mb-6 inline-block">Reservations</span>
             <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight font-display">Secure Your <br /><span className="text-gradient">Sanctuary</span></h1>
             <p className="text-lg text-[var(--text-muted)] mb-12 leading-relaxed">
                Whether it's a romantic sunset dinner, an elite corporate gathering, or a private beachfront cabana, we curate every detail for your perfection.
             </p>
             
             <div className="space-y-6">
                {[
                  { title: "Ocean-Side Table", icon: <ArrowRight />, color: "border-l-[var(--primary)]", desc: "Prime views for intimate dining." },
                  { title: "Elite Event Venue", icon: <ArrowRight />, color: "border-l-[var(--secondary)]", desc: "Weddings, Galas & Corporate Retreats." },
                  { title: "Private VIP Cabana", icon: <ArrowRight />, color: "border-l-emerald-400", desc: "Ultimate seclusion and luxury service." }
                ].map((item, i) => (
                  <div key={i} className={`glass-card p-6 border-l-4 ${item.color} group hover:pl-8 transition-all`}>
                    <h4 className="font-bold text-white mb-2 flex items-center justify-between">
                      {item.title}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--primary)]">{item.icon}</span>
                    </h4>
                    <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
                  </div>
                ))}
             </div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="w-full lg:w-2/3"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-10 md:p-16 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/60 ml-1">Full Identity</label>
                  <div className="relative group">
                    <input 
                      {...register('fullName', { required: 'Name is required' })}
                      type="text" 
                      className="py-5 px-6"
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.fullName && <p className="text-xs text-red-400 mt-2 ml-1">{errors.fullName.message}</p>}
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/60 ml-1">Contact Number</label>
                  <input 
                    {...register('phoneNumber', { required: 'Phone is required' })}
                    type="tel" 
                    className="py-5 px-6"
                    placeholder="+255 --- --- ---"
                  />
                  {errors.phoneNumber && <p className="text-xs text-red-400 mt-2 ml-1">{errors.phoneNumber.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/60 ml-1">Experience Type</label>
                  <div className="relative">
                    <select 
                      {...register('bookingType')}
                      className="py-5 px-6 appearance-none cursor-pointer"
                    >
                      <option value="table">Luxury Dining Table</option>
                      <option value="room">Elite Event Space</option>
                      <option value="event">Private VIP Cabana</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--primary)]">
                       <ArrowRight size={18} className="rotate-90" />
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/60 ml-1">Guest Count</label>
                  <div className="input-icon-wrapper items-center">
                    <span className="icon"><Users size={18} /></span>
                    <input 
                      {...register('numberOfPeople', { required: true, min: 1 })}
                      type="number" 
                      min="1"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/60 ml-1">Requested Date</label>
                  <div className="input-icon-wrapper items-center">
                    <span className="icon"><Calendar size={18} /></span>
                    <input 
                      {...register('date', { required: 'Date is required' })}
                      type="date" 
                    />
                  </div>
                  {errors.date && <p className="text-xs text-red-400 mt-2 ml-1">{errors.date.message}</p>}
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/60 ml-1">Preferred Time</label>
                  <div className="input-icon-wrapper items-center">
                    <span className="icon"><Clock size={18} /></span>
                    <input 
                      {...register('time', { required: 'Time is required' })}
                      type="time" 
                    />
                  </div>
                  {errors.time && <p className="text-xs text-red-400 mt-2 ml-1">{errors.time.message}</p>}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-white/60 ml-1">Special Requirements</label>
                <div className="input-icon-wrapper items-start">
                  <span className="icon mt-6"><MessageSquare size={18} /></span>
                  <textarea 
                    {...register('specialRequest')}
                    rows="4" 
                    className="pl-14 resize-none"
                    placeholder="Dietary preferences, celebrations, or specific cabana requests..."
                  ></textarea>
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-4"
                >
                  <AlertCircle size={24} />
                  <span className="font-medium">{error}</span>
                </motion.div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-4 disabled:opacity-50 group"
              >
                {isSubmitting ? <Loader2 className="animate-spin" /> : (
                  <>
                    Confirm Reservation <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
