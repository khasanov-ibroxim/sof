// @ts-ignore
import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Clock , Send } from 'lucide-react';
// @ts-ignore
import logo from "../assets/logo.png"
const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="sof" style={{width: '180px', height: '100px', objectFit: 'cover'}}/>
            <p className="text-gray-400 leading-relaxed">Премиум даражадаги мазали таъм ва шинам муҳитдан баҳраманд бўлинг. Биз билан ҳақиқий сифат ва лаззатни ҳис этинг.</p>
            <div className="flex space-x-4 pt-4">
              <a href="https://t.me/sofcafe_bot" className="text-gray-400 hover:text-gold-400 transition-colors"><Send /></a>
              <a href="https://www.instagram.com/sofcafe.uz/" className="text-gray-400 hover:text-gold-400 transition-colors"><Instagram /></a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors"><Facebook /></a>
            </div>
          </div>

          {/* Quick Contact */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-white mb-4">Боғланиш</h3>
            <div className="flex items-start gap-3 text-gray-400">
              <MapPin className="mt-1 flex-shrink-0 text-gold-500" size={18} />
              <span>Массив Сергели-7 , 3</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Phone className="flex-shrink-0 text-gold-500" size={18} />
              <a href={"tel:1409"}>1409</a>
            </div>
            <div className="flex items-start gap-3 text-gray-400">
              <Clock className="mt-1 flex-shrink-0 text-gold-500" size={18} />
              <div>
                <p>Душ-Жум: 10:00 - 22:00</p>
                <p>Шан-Якш: 09:00 - 23:00</p>
              </div>
            </div>
          </div>

          {/* Newsletter / Contact Form */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-white mb-4">Жой банд қилиш</h3>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Исмингиз"
                className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors"
              />
              <input 
                type="tel" 
                placeholder="Телефон рақамингиз"
                className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button className="w-full bg-gold-600 hover:bg-gold-500 text-black font-bold py-2 rounded-lg transition-colors">
                Банд қилиш
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 mt-16 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Sof Cafe Restaurant. Барча ҳуқуқлар ҳимояланган.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;