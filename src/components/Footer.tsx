import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-black/5 pt-20 pb-10 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="text-3xl font-bold tracking-tighter mb-6 block">
              MELO<span className="text-primary">.</span>
            </a>
            <p className="text-slate-600 max-w-sm mb-8">
              L'élégance gastronomique au cœur de Dakar. Une expérience culinaire où tradition et modernité se rencontrent.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/melo_dakar?igsh=MWl3N3RrYjh6NDR1ZA==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Liens Rapides</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#home" className="hover:text-slate-900 transition-colors">Accueil</a></li>
              <li><a href="#about" className="hover:text-slate-900 transition-colors">À propos</a></li>
              <li><a href="#menu" className="hover:text-slate-900 transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-slate-900 transition-colors">Galerie</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                <span>Almadies, Route des Méridiens<br />Dakar, Sénégal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary shrink-0" />
                <span>+221 33 800 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary shrink-0" />
                <span>melopatisserie@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-black/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Melo Dakar. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Mentions légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
