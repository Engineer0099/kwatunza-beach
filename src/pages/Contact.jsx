import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, ArrowRight } from 'lucide-react';

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Message sent successfully! Our concierge will be in touch.');
    reset();
  };

  const contactInfo = [
    { 
      icon: <Phone size={24} />, 
      title: "Concierge Hotlines", 
      details: ["+255 123 456 789", "+255 987 654 321"],
      color: "text-orange-400"
    },
    { 
      icon: <Mail size={24} />, 
      title: "Electronic Inquiries", 
      details: ["experience@kwatunza.com", "events@kwatunza.com"],
      color: "text-blue-400"
    },
    { 
      icon: <MapPin size={24} />, 
      title: "Coastal Address", 
      details: ["Kigamboni Beach Road", "Dar es Salaam, Tanzania"],
      color: "text-emerald-400"
    },
    { 
      icon: <Clock size={24} />, 
      title: "Service Hours", 
      details: ["Mon - Thu: 10:00 - 23:00", "Fri - Sun: 09:00 - 02:00"],
      color: "text-rose-400"
    }
  ];

  return (
    <div className="pb-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[var(--primary)]/5 rounded-full blur-[120px] -ml-64 -mt-64"></div>
      
      <div className="container relative z-10">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[var(--primary)] font-bold uppercase tracking-[0.2em] mb-4 inline-block"
          >
            Connect With Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-bold mb-8 font-display"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto"
          >
            Have a question or a special request? Our team is dedicated to providing you with the ultimate coastal response.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((info, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card group hover:border-[var(--primary)]/30"
                >
                  <div className="flex gap-6 items-start">
                    <div className={`p-4 glass rounded-2xl ${info.color} group-hover:scale-110 transition-transform duration-500`}>
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
                      {info.details.map((line, i) => (
                        <p key={i} className="text-[var(--text-muted)] text-sm mb-1">{line}</p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Action Button */}
            <motion.a 
              href="https://wa.me/+255123456789"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between p-8 rounded-[32px] bg-emerald-500/10 border border-emerald-500/20 group hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-emerald-500 rounded-2xl text-white shadow-lg shadow-emerald-500/40 group-hover:rotate-12 transition-transform">
                  <MessageCircle size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Instant WhatsApp</h4>
                  <p className="text-emerald-500/80 text-sm font-medium">Available for immediate assistance</p>
                </div>
              </div>
              <ArrowRight className="text-emerald-500 group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </div>

          {/* Contact Form */}
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="lg:col-span-7"
          >
            <div className="glass-card p-10 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)]/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              
              <h2 className="text-4xl font-bold text-white mb-10 font-display">Send a Dispatch</h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 ml-1">Full Identity</label>
                    <div className="input-icon-wrapper items-center">
                      <span className="icon"><User size={18} /></span>
                      <input 
                        {...register('name', { required: 'Identity is required' })}
                        placeholder="e.g. Alexander Hamilton"
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-400 mt-2 ml-1">{errors.name.message}</p>}
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 ml-1">Digital Address</label>
                    <div className="input-icon-wrapper items-center">
                      <span className="icon"><Mail size={18} /></span>
                      <input 
                        {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid address' } })}
                        placeholder="name@luxury.com"
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-400 mt-2 ml-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 ml-1">Your Narrative</label>
                  <div className="input-icon-wrapper items-start">
                    <span className="icon mt-6"><MessageSquare size={18} /></span>
                    <textarea 
                      {...register('message', { required: 'A message is required' })}
                      rows="6"
                      className="pl-14 resize-none"
                      placeholder="How may we elevate your experience?"
                    ></textarea>
                  </div>
                  {errors.message && <p className="text-xs text-red-400 mt-2 ml-1">{errors.message.message}</p>}
                </div>

                <button 
                  type="submit"
                  className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-4 group"
                >
                  Send Transmission <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Cinematic Map Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 h-[500px] rounded-[48px] overflow-hidden relative group"
        >
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000" 
            alt="Kigamboni Coastline"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-color)] via-transparent to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="glass-card p-10 max-w-lg text-center backdrop-blur-3xl">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-orange-500/20">
                <MapPin size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Visit The Sanctuary</h3>
              <p className="text-[var(--text-muted)] mb-8">Plot 42, Kigamboni Beach Front, Dar es Salaam. Follow the sound of the waves.</p>
              <button className="btn-primary px-10">Get Navigations</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
