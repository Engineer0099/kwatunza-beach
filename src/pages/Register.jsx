import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Phone, Loader2, AlertCircle } from 'lucide-react';

const Register = () => {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await signup(data.email, data.password, data.fullName, data.phoneNumber);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Registration failed. Email might already be taken.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-md w-full p-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">Join Us</h1>
          <p className="text-[var(--text-muted)]">Create an account for the best experience</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2">Full Name</label>
            <div className="relative">
               <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
               <input 
                 {...register('fullName', { required: 'Name is required' })}
                 className="w-full p-4 pl-12 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                 placeholder="John Doe"
               />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Phone Number</label>
            <div className="relative">
               <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
               <input 
                 {...register('phoneNumber', { required: 'Phone is required' })}
                 className="w-full p-4 pl-12 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                 placeholder="+255..."
               />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Email Address</label>
            <div className="relative">
               <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
               <input 
                 {...register('email', { required: 'Email is required' })}
                 type="email" 
                 className="w-full p-4 pl-12 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                 placeholder="name@email.com"
               />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Password</label>
            <div className="relative">
               <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
               <input 
                 {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
                 type="password" 
                 className="w-full p-4 pl-12 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                 placeholder="••••••••"
               />
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 text-red-500 flex items-center gap-3">
              <AlertCircle size={20} />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full py-5 mt-4 rounded-2xl bg-[var(--primary)] text-white font-bold text-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="animate-spin" /> : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center text-[var(--text-muted)]">
          Already have an account? <Link to="/login" className="text-[var(--primary)] font-bold hover:underline">Sign In</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
