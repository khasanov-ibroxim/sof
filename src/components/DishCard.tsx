// @ts-ignore
import React from 'react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { Plus, Minus } from 'lucide-react';

interface DishCardProps {
  item: MenuItem;
}

const DishCard: React.FC<DishCardProps> = ({ item }) => {
  const { addToCart, cart, updateQuantity } = useCart();
  
  // @ts-ignore
    const cartItem = cart.find(cartItem => cartItem.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="group bg-dark-800 rounded-2xl overflow-hidden shadow-lg border border-white/5 hover:border-gold-500/50 transition-all duration-300 hover:shadow-gold-500/10 hover:-translate-y-1 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-60" />
        
        {quantity > 0 && (
           <div className="absolute top-2 right-2 bg-gold-500 text-black font-bold w-8 h-8 rounded-full flex items-center justify-center shadow-lg animate-fade-in-up">
             {quantity}
           </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
            {item.name}
          </h3>
          <span className="text-gold-400 font-bold text-lg">{item.price.toLocaleString()} сум</span>
        </div>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>
        
        {quantity > 0 ? (
           <div className="w-full mt-auto flex items-center justify-between bg-dark-900 rounded-lg p-1 border border-gold-500/30 animate-fade-in-up">
              <button 
                onClick={(e) => {
                    e.stopPropagation();
                    updateQuantity(item.id, -1);
                }}
                className="w-10 h-10 flex items-center justify-center bg-dark-800 text-white hover:text-red-400 hover:bg-dark-700 rounded-md transition-all"
              >
                <Minus size={18} />
              </button>
              <span className="font-bold text-white text-lg px-4">{quantity}</span>
              <button 
                onClick={(e) => {
                    e.stopPropagation();
                    updateQuantity(item.id, 1);
                }}
                className="w-10 h-10 flex items-center justify-center bg-gold-500 text-black hover:bg-gold-400 rounded-md transition-all shadow-md shadow-gold-500/20"
              >
                <Plus size={18} />
              </button>
           </div>
        ) : (
          <button
            onClick={() => addToCart(item)}
            className="w-full mt-auto py-2.5 bg-white/10 hover:bg-gold-500 hover:text-gold text-gold rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-white/20"
          >
            <Plus size={18} />
              Саватга қўшиш
          </button>
        )}
      </div>
    </div>
  );
};

export default DishCard;