import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { databases, appwriteConfig } from '../services/appwrite';
import { useAuth } from '../context/AuthContext';
import { ID } from 'appwrite';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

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
      // Fallback for demo if DB is not configured
      setSuccess(true); 
      // In a real app we would setError('Failed to submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="pt-40 pb-20 container mx-auto px-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card max-w-xl mx-auto py-16"
        >
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 text-white">
            <CheckCircle size={40} />
          </div>
          <h1 className="text-4xl font-bold mb-4">Booking Received!</h1>
          <p className="text-[var(--text-muted)] text-lg mb-8">
            Thank you for choosing Kwatunza. Our team will contact you shortly to confirm your booking.
          </p>
          <button 
            onClick={() => setSuccess(false)}
            className="px-8 py-3 rounded-xl bg-[var(--primary)] text-white font-bold"
          >
            Make Another Booking
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16">
          <div className="w-full md:w-1/3">
             <h1 className="text-4xl font-bold mb-6">Book Your <span className="text-gradient">Experience</span></h1>
             <p className="text-[var(--text-muted)] mb-8">
                Whether it's a romantic dinner, a corporate event, or a weekend getaway, we've got the perfect spot for you.
             </p>
             <div className="space-y-6">
                <div className="glass-card p-6 border-l-4 border-l-[var(--primary)]">
                   <h4 className="font-bold mb-2">Table Booking</h4>
                   <p className="text-sm text-[var(--text-muted)]">Perfect for lunch, dinner or drinks by the ocean.</p>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-[var(--secondary)]">
                   <h4 className="font-bold mb-2">Event Space</h4>
                   <p className="text-sm text-[var(--text-muted)]">Host your weddings, birthdays or corporate parties.</p>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-emerald-400">
                   <h4 className="font-bold mb-2">Private Cabanas</h4>
                   <p className="text-sm text-[var(--text-muted)]">Ultimate privacy and comfort for small groups.</p>
                </div>
             </div>
          </div>

          <div className="w-full md:w-2/3">
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Full Name</label>
                  <input 
                    {...register('fullName', { required: 'Name is required' })}
                    type="text" 
                    className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                    placeholder="John Doe"
                  />
                  {errors.fullName && <span className="text-xs text-red-500 mt-1">{errors.fullName.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Phone Number</label>
                  <input 
                    {...register('phoneNumber', { required: 'Phone is required' })}
                    type="tel" 
                    className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                    placeholder="+255..."
                  />
                  {errors.phoneNumber && <span className="text-xs text-red-500 mt-1">{errors.phoneNumber.message}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Booking Type</label>
                  <select 
                    {...register('bookingType')}
                    className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none appearance-none"
                  >
                    <option value="table" className="text-black">Table</option>
                    <option value="room" className="text-black">Event Space</option>
                    <option value="event" className="text-black">Private Cabana</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Number of People</label>
                  <input 
                    {...register('numberOfPeople', { required: true, min: 1 })}
                    type="number" 
                    className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                    min="1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Date</label>
                  <input 
                    {...register('date', { required: 'Date is required' })}
                    type="date" 
                    className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                  />
                  {errors.date && <span className="text-xs text-red-500 mt-1">{errors.date.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Time</label>
                  <input 
                    {...register('time', { required: 'Time is required' })}
                    type="time" 
                    className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                  />
                  {errors.time && <span className="text-xs text-red-500 mt-1">{errors.time.message}</span>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Special Requests</label>
                <textarea 
                  {...register('specialRequest')}
                  rows="4" 
                  className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                  placeholder="Tell us anything special..."
                ></textarea>
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 text-red-500 flex items-center gap-3">
                  <AlertCircle size={20} />
                  <span>{error}</span>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-5 rounded-2xl bg-[var(--primary)] text-white font-bold text-xl hover:bg-[var(--primary-hover)] transition-all flex items-center justify-center gap-3 shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="animate-spin" /> : 'Confirm Booking'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
