import { motion } from 'motion/react';

const images = [
  "https://lh3.googleusercontent.com/d/1LhxB83lxACW_tIRsk0z6ubnJmBPG1ays",
  "https://lh3.googleusercontent.com/d/1RL0QlKOOBWk-8GdyUEsK5AlTDXsd4K7t",
  "https://lh3.googleusercontent.com/d/15iWZnfLhSVkiI_FSP_UHOugPx_CIXl7-",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">L'univers <span className="text-gradient-primary">Melo</span></h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Un aperçu de notre atmosphère unique et de nos créations culinaires.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[180px] md:auto-rows-[200px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="md:col-span-8 md:row-span-2 rounded-3xl overflow-hidden relative"
          >
            <img src={images[0]} alt="Gallery 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="md:col-span-4 rounded-3xl overflow-hidden relative"
          >
            <img src={images[1]} alt="Gallery 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="md:col-span-4 rounded-3xl overflow-hidden relative"
          >
            <img src={images[2]} alt="Gallery 3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
