// @ts-ignore
import React, { useState } from 'react';
import { MenuItem } from '../types';
import DishCard from '../components/DishCard';
import { Search } from 'lucide-react';
import AIChef from "./AIChef";
import {MENU_ITEMS} from "../context/menu_db"
interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [filter, setFilter] = useState('Барчаси');
  const [searchTerm, setSearchTerm] = useState('');

  // @ts-ignore
  const categories = ['Барчаси', ...Array.from(new Set(items.map(item => item.category)))];

  const filteredItems = items.filter(item => {
    const matchesCategory = filter === 'Барчаси' || item.category === filter;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif font-bold text-white mb-4">Бизнинг Таомнома</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Моҳир ошпазларимиз томонидан меҳр билан тайёрланган бетакрор таомлардан баҳраманд бўлинг.</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === cat 
                    ? 'bg-gold-500 text-black shadow-lg shadow-gold-500/20' 
                    : 'bg-dark-800 text-gray-400 hover:bg-dark-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Таомни излаш..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-dark-800 border border-white/10 rounded-full pl-10 pr-4 py-2 text-white focus:outline-none focus:border-gold-500 transition-colors"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <DishCard key={item.id} item={item} />
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Сизнинг талабларингизга мос таомлар топилмади.</p>
          </div>
        )}

      </div>
      <AIChef menuItems={MENU_ITEMS}/>
    </div>
  );
};

export default Menu;