import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Message sent successfully! (Demo Mode)');
    reset();
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Get in <span className="text-gradient">Touch</span></h1>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto">Have questions? We'd love to hear from you. Reach out via the form or our contact details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="p-4 glass rounded-2xl text-[var(--primary)] h-fit">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Call Us</h3>
                <p className="text-[var(--text-muted)]">+255 123 456 789</p>
                <p className="text-[var(--text-muted)]">+255 987 654 321</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="p-4 glass rounded-2xl text-[var(--secondary)] h-fit">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Email Us</h3>
                <p className="text-[var(--text-muted)]">info@kwatunza.com</p>
                <p className="text-[var(--text-muted)]">bookings@kwatunza.com</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="p-4 glass rounded-2xl text-emerald-400 h-fit">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Our Location</h3>
                <p className="text-[var(--text-muted)]">Kigamboni Beach Road, Dar es Salaam, Tanzania</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="p-4 glass rounded-2xl text-red-400 h-fit">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Opening Hours</h3>
                <p className="text-[var(--text-muted)]">Mon - Thu: 10:00 AM - 11:00 PM</p>
                <p className="text-[var(--text-muted)]">Fri - Sun: 09:00 AM - 02:00 AM</p>
              </div>
            </div>
            
            {/* Embedded Map Placeholder */}
            <div className="h-64 rounded-3xl overflow-hidden glass border p-2">
               <div className="w-full h-full bg-slate-800 rounded-2xl relative flex items-center justify-center overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" className="opacity-20 absolute inset-0 w-full h-full object-cover" alt="Map Placeholder"/>
                  <button className="px-6 py-2 glass rounded-full relative z-10 font-bold hover:bg-white/10 transition-all">
                    Open in Google Maps
                  </button>
               </div>
            </div>
          </div>

          {/* Form */}
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="glass-card p-10"
          >
            <h2 className="text-3xl font-bold mb-8">Send a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Full Name</label>
                <input 
                  {...register('name', { required: 'Name is required' })}
                  className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                  placeholder="Your Name"
                />
                {errors.name && <span className="text-xs text-red-500 mt-1">{errors.name.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Email Address</label>
                <input 
                  {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                  className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none"
                  placeholder="your@email.com"
                />
                {errors.email && <span className="text-xs text-red-500 mt-1">{errors.email.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Message</label>
                <textarea 
                  {...register('message', { required: 'Message is required' })}
                  rows="6"
                  className="p-4 glass rounded-xl focus:ring-2 ring-[var(--primary)] outline-none resize-none"
                  placeholder="How can we help?"
                ></textarea>
                {errors.message && <span className="text-xs text-red-500 mt-1">{errors.message.message}</span>}
              </div>

              <button 
                type="submit"
                className="w-full py-5 rounded-2xl bg-[var(--primary)] text-white font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
