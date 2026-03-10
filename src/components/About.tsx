import { motion } from 'motion/react';
import { TextGenerateEffect } from './ui/text-generate-effect';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col gap-8 items-center md:items-start"
          >
            <div className="relative w-full max-w-sm">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/d/1il3SVZ5EB8eQWZd6xfyoisVbGvoessme" 
                  alt="Chef at work" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 glass p-6 rounded-3xl max-w-xs hidden md:block">
                <p className="text-2xl font-serif italic mb-2">"La cuisine est une mélodie que l'on déguste."</p>
                <p className="text-sm text-slate-500 uppercase tracking-widest">— Chef Exécutif</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Notre Histoire</h2>
            <div className="mb-6">
              <TextGenerateEffect 
                words="L'essence de Dakar,"
                duration={1}
                filter={false}
                className="text-4xl md:text-5xl font-bold leading-tight"
              />
              <TextGenerateEffect 
                words="l'élégance du monde."
                duration={1}
                delay={0.8}
                filter={false}
                className="text-4xl md:text-5xl font-bold leading-tight text-slate-400"
              />
            </div>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <TextGenerateEffect 
                words="Niché au cœur de Dakar, Melo est né d'une vision audacieuse : redéfinir la gastronomie sénégalaise en la mariant aux techniques culinaires internationales les plus raffinées."
                duration={1}
                delay={1.5}
                filter={false}
                className="font-normal"
              />
              <TextGenerateEffect 
                words="Chaque plat raconte une histoire, chaque ingrédient est sélectionné avec une rigueur absolue auprès de producteurs locaux passionnés. Notre cadre, pensé comme un écrin futuriste et chaleureux, vous invite à un voyage sensoriel inoubliable."
                duration={1}
                delay={2.5}
                filter={false}
                className="font-normal"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <p className="text-4xl font-bold text-slate-900 mb-2">10+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider">Chefs Experts</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-slate-900 mb-2">100%</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider">Fait Maison</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
