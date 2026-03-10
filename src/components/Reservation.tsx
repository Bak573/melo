import { motion } from 'motion/react';
import { Calendar, Users, Clock } from 'lucide-react';
import { SparklesCore } from '@/src/components/ui/sparkles';

export default function Reservation() {
  return (
    <section id="reservation" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative rounded-[2.5rem] overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop" 
              alt="Restaurant Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 p-8 md:p-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Réservez votre <br />
                <span className="text-primary">Table</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Assurez-vous une place de choix pour une soirée mémorable. Que ce soit pour un dîner intime ou une grande célébration, nous sommes là pour rendre l'instant magique.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Prénom & Nom</label>
                    <input type="text" className="w-full bg-white/50 border border-black/10 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary transition-colors" placeholder="Jean Dupont" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Téléphone</label>
                    <input type="tel" className="w-full bg-white/50 border border-black/10 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary transition-colors" placeholder="+221 XX XXX XX XX" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="date" className="w-full bg-white/50 border border-black/10 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:border-primary transition-colors [color-scheme:light]" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Heure</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <select className="w-full bg-white/50 border border-black/10 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:border-primary transition-colors appearance-none">
                        {Array.from({ length: 26 }).map((_, i) => {
                          const hour = Math.floor(i / 2) + 8;
                          const minute = i % 2 === 0 ? '00' : '30';
                          const time = `${hour.toString().padStart(2, '0')}:${minute}`;
                          return <option key={time} value={time} className="bg-surface">{time}</option>;
                        })}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">Personnes</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <select className="w-full bg-white/50 border border-black/10 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:border-primary transition-colors appearance-none">
                        <option value="1" className="bg-surface">1 Personne</option>
                        <option value="2" className="bg-surface">2 Personnes</option>
                        <option value="3" className="bg-surface">3 Personnes</option>
                        <option value="4" className="bg-surface">4 Personnes</option>
                        <option value="5+" className="bg-surface">5+ Personnes</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">Demandes spéciales / Description</label>
                  <textarea 
                    className="w-full bg-white/50 border border-black/10 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary transition-colors resize-none" 
                    rows={3}
                    placeholder="Allergies, anniversaire, préférences..."
                  ></textarea>
                </div>

                <button 
                  type="button"
                  onClick={() => window.open('https://wa.me/221783891994', '_blank')}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-colors mt-4 flex items-center justify-center gap-2 relative overflow-hidden group"
                >
                  <SparklesCore
                    background="transparent"
                    minSize={0.4}
                    maxSize={1}
                    particleDensity={1200}
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    particleColor="#FFFFFF"
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Confirmer la réservation sur WhatsApp (+221 78 389 19 94)
                  </span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
