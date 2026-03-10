import { motion } from 'motion/react';
import { ArrowRight, Star, ChefHat, Flame } from 'lucide-react';
import { SparklesCore } from '@/src/components/ui/sparkles';
import { TextShimmer } from '@/src/components/ui/text-shimmer';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Massive Background Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[15vw] font-black leading-none tracking-tighter whitespace-nowrap"
        >
          MELO DAKAR
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="flex flex-col items-start gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              L'art culinaire <br />
              <TextShimmer
                duration={1.5}
                className="text-5xl md:text-7xl font-bold [--base-color:theme(colors.emerald.600)] [--base-gradient-color:theme(colors.emerald.200)] dark:[--base-color:theme(colors.emerald.700)] dark:[--base-gradient-color:theme(colors.emerald.400)]"
              >
                réinventé
              </TextShimmer> à Dakar.
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-md leading-relaxed">
              Une expérience gastronomique immersive où les saveurs locales rencontrent l'élégance contemporaine.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#reservation"
              className="px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 group relative overflow-hidden"
            >
              <SparklesCore
                background="transparent"
                minSize={0.4}
                maxSize={1}
                particleDensity={1200}
                className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                particleColor="#FFFFFF"
              />
              <span className="relative z-10 flex items-center gap-2">
                Réserver une table
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </span>
            </a>
            <a
              href="#menu"
              className="px-8 py-4 rounded-full border border-black/10 hover:bg-black/5 transition-colors font-semibold relative overflow-hidden group"
            >
              <SparklesCore
                background="transparent"
                minSize={0.4}
                maxSize={1}
                particleDensity={800}
                className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                particleColor="#000000"
              />
              <span className="relative z-10">Découvrir le menu</span>
            </a>
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col gap-4 mt-8"
          >
            <div className="flex items-center gap-4 glass px-4 py-3 rounded-2xl w-fit">
              <div className="bg-black/5 p-2 rounded-full">
                <Star className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Événements Spéciaux</p>
                <p className="text-xs text-slate-500">Privatisation & Traiteur</p>
              </div>
            </div>
            <div className="flex items-center gap-4 glass px-4 py-3 rounded-2xl w-fit ml-8">
              <div className="bg-black/5 p-2 rounded-full">
                <ChefHat className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Chefs Étoilés</p>
                <p className="text-xs text-slate-500">Une brigade d'excellence</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Image / 3D Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col justify-center items-center gap-8"
        >
          <div className="relative flex justify-center items-center">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
            {/* Using a high quality food image cropped as a circle to simulate a top-down plate */}
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop"
              alt="Plat Signature Melo Dakar"
              className="w-[80%] max-w-[450px] aspect-square object-cover rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5 z-10"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating elements around the plate */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 right-4 md:top-10 md:right-10 glass p-3 rounded-2xl z-20 flex items-center gap-3"
            >
              <Flame className="text-secondary" size={24} />
              <div>
                <p className="text-xs font-bold">Nouveau</p>
                <p className="text-[10px] text-slate-500">Grillades Premium</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
