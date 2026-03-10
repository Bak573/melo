import { motion } from 'motion/react';
import { ShoppingBag, Sparkles, CalendarCheck, Clock, ShieldCheck, MapPin } from 'lucide-react';

const features = [
  { icon: ShoppingBag, title: "Commandes en ligne", desc: "Emportez l'expérience Melo chez vous." },
  { icon: Sparkles, title: "Hygiène irréprochable", desc: "Des standards de propreté stricts." },
  { icon: CalendarCheck, title: "Réservation facile", desc: "Réservez votre table en quelques clics." },
  { icon: ShieldCheck, title: "Chefs de classe mondiale", desc: "Une expertise culinaire reconnue." },
  { icon: Clock, title: "Service continu", desc: "Ouvert 7j/7 pour satisfaire vos envies." },
  { icon: MapPin, title: "Espaces privés", desc: "Salons VIP pour vos événements." },
];

export default function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              L'excellence à <br />
              <span className="text-slate-400">votre service</span>
            </h2>
            <p className="text-slate-600 mb-12 max-w-md">
              Nous offrons bien plus qu'un excellent repas. De la commande en ligne au service en salle, chaque détail est pensé pour une expérience exceptionnelle.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl h-fit text-primary">
                    <feature.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-3xl overflow-hidden hidden lg:block"
          >
            <img 
              src="https://lh3.googleusercontent.com/d/1vjj0u-mpII8G0A1vb1wXdj9n00r87XcY" 
              alt="Service Melo Dakar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
