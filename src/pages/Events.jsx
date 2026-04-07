import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Neon Beach Party",
      date: "August 24, 2024",
      time: "8:00 PM onwards",
      price: "$20",
      img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      desc: "Light up the night with our glow-in-the-dark beach festival featuring top local DJs."
    },
    {
      id: 2,
      title: "Wine & Jazz Night",
      date: "September 02, 2024",
      time: "6:00 PM - 10:00 PM",
      price: "$45",
      img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=800",
      desc: "A sophisticated evening of smooth jazz and a selection of premium international wines."
    },
    {
      id: 3,
      title: "Family Fun Day",
      date: "September 15, 2024",
      time: "10:00 AM - 5:00 PM",
      price: "Free Entry",
      img: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=800",
      desc: "Games, sandcastle competitions, and special kids menus for a perfect family outing."
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Upcoming <span className="text-gradient">Events</span></h1>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto">There is always something happening at Kwatunza. Join us for our next big celebration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card flex flex-col p-0 overflow-hidden"
            >
              <div className="h-64 relative overflow-hidden">
                <img src={event.img} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" alt={event.title} />
                <div className="absolute top-4 right-4 px-4 py-2 glass rounded-lg font-bold text-sm">
                  {event.price}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{event.title}</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-[var(--text-muted)]">
                    <Calendar size={18} className="text-[var(--primary)]" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--text-muted)]">
                    <Ticket size={18} className="text-[var(--primary)]" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--text-muted)]">
                    <MapPin size={18} className="text-[var(--primary)]" />
                    <span>Main Lounge</span>
                  </div>
                </div>
                <p className="text-[var(--text-muted)] mb-8 line-clamp-2">
                  {event.desc}
                </p>
                <Link to="/booking" className="w-full py-4 rounded-xl bg-[var(--primary)] text-white font-bold hover:bg-[var(--primary-hover)] transition-all flex items-center justify-center gap-2">
                   Book Event
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
