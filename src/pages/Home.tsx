// @ts-ignore
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Coffee, Award } from 'lucide-react';
import DishCard from '../components/DishCard';
// @ts-ignore
import video_sof from '../assets/sof_video.mov'
import AIChef from "./AIChef";
import {MENU_ITEMS} from "../context/menu_db"

const Home: React.FC = ({ popularDishes }) => {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Video */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                        poster="https://images.unsplash.com/photo-1514362545857-3bc16549766b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                    >
                        <source src={video_sof} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-black/60 gradient-mask-b-0" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8 animate-fade-in-up">
                    <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight">
                        Бетакрор Таъм ва <span className="text-gold-400">Лаззат Олами</span>
                    </h1>
                    <p className="text-xl text-gray-200 font-light max-w-2xl mx-auto">
                        Ҳар бир луқмада мукаммалликни ҳис этинг. Сархил маҳсулотлар, моҳир ошпазлар ва шинам муҳит фақат сиз учун.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <Link
                            to="/menu"
                            className="px-8 py-4 bg-gold-500 text-black font-bold rounded-full hover:bg-gold-400 transition-all hover:scale-105 flex items-center justify-center gap-2"
                        >
                            Таомнома <ArrowRight size={20} />
                        </Link>
                        <Link
                            to="/menu"
                            className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-black transition-all hover:scale-105"
                        >
                            Буюртма бериш
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-dark-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-8 bg-dark-800 rounded-2xl hover:bg-dark-800/80 transition-colors border border-white/5">
                            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
                                <Truck size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Тезкор Етказиб Бериш</h3>
                            <p className="text-gray-400">Иссиқ ва мазали таомлар 30 дақиқа ичида эшигингиз тагида.</p>
                        </div>
                        <div className="p-8 bg-dark-800 rounded-2xl hover:bg-dark-800/80 transition-colors border border-white/5">
                            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
                                <Award size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Олий Сифат</h3>
                            <p className="text-gray-400">Биз фақат энг сархил ва табиий фермер маҳсулотларидан фойдаланамиз.</p>
                        </div>
                        <div className="p-8 bg-dark-800 rounded-2xl hover:bg-dark-800/80 transition-colors border border-white/5">
                            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
                                <Coffee size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Шинам Муҳит</h3>
                            <p className="text-gray-400">Замонавий дизайн ва аъло даражадаги хизмат кўрсатишдан завқланинг.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Dishes */}
            <section className="py-20 bg-dark-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-gold-500 font-bold tracking-wider uppercase text-sm">Мижозлар Танлови</span>
                        <h2 className="text-4xl font-serif font-bold text-white mt-2">Машҳур Таомлар</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {popularDishes.slice(0, 3).map((item) => (
                            <DishCard key={item.id} item={item} />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/menu" className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-bold border-b-2 border-gold-500 pb-1 hover:border-gold-300 transition-all">
                            Барча таомларни кўриш <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-dark-900 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <h2 className="text-4xl font-serif font-bold text-white text-center mb-16">Мижозларимиз фикрлари</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-dark-800 p-8 rounded-2xl border border-white/5 relative">
                            <div className="flex gap-1 text-gold-500 mb-4">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-300 italic mb-6">"Мен кўрган энг зўр ресторан! Таомлари жуда мазали, айниқса стейкни маромига етказиб пиширишар экан. Хизмат кўрсатиш аъло даражада."</p>
                            <div className="flex items-center gap-4">
                                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="w-12 h-12 rounded-full border-2 border-gold-500" />
                                <div>
                                    <h4 className="text-white font-bold">Малика Аҳмедова</h4>
                                    <span className="text-gray-500 text-sm">Фудблогер</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-dark-800 p-8 rounded-2xl border border-white/5 relative">
                            <div className="flex gap-1 text-gold-500 mb-4">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-300 italic mb-6">"Тезкор етказиб бериш хизматидан жуда мамнунман. Ҳар куни тушликка шу ердан буюртма бераман. Маҳсулотлар доим янги ва сархил."</p>
                            <div className="flex items-center gap-4">
                                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-12 h-12 rounded-full border-2 border-gold-500" />
                                <div>
                                    <h4 className="text-white font-bold">Жамшид Каримов</h4>
                                    <span className="text-gray-500 text-sm">Доимий мижоз</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
<AIChef menuItems={MENU_ITEMS}/>
        </div>
    );
};

export default Home;