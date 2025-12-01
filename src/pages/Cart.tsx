// @ts-ignore
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import {Link} from "react-router-dom"
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, MapPin, X, Loader2, CheckCircle } from 'lucide-react';

const Cart: React.FC = () => {
    const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        latitude: null as number | null,
        longitude: null as number | null
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            alert("Браузерингиз геолокацияни қўллаб-қувватламайди.");
            return;
        }

        setLocationLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setFormData(prev => ({
                    ...prev,
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                }));
                setLocationLoading(false);
            },
            (error) => {
                console.error("Error getting location:", error);
                alert("Локацияни олишда хатолик юз берди. Рухсат берилганини текширинг.");
                setLocationLoading(false);
            }
        );
    };

    // @ts-ignore
    const handleSubmit = async (e)  => {
        e.preventDefault();
        setIsSubmitting(true);

        const orderData = {
            user: formData,
            items: cart,
            totalAmount: (total + 10000), // Including tax
            currency: 'USD',
            timestamp: new Date().toISOString()
        };
        console.log(orderData)
        try {
            // Simulation of a POST request
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (response.ok) {
                alert(`Раҳмат, ${formData.name}! Буюртмангиз қабул қилинди.\nТез орада оператор сиз билан боғланади.`);
                clearCart();
                setIsModalOpen(false);
            } else {
                throw new Error('Server response was not ok');
            }
        } catch (error) {
            console.error('Order submission error:', error);
            alert("Буюртма юборишда хатолик юз берди. Илтимос, қайта уриниб кўринг.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-dark-900 pt-32 pb-20 px-4 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-dark-800 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag className="text-gray-600" size={48} />
                </div>
                <h2 className="text-3xl font-serif font-bold text-white mb-4">Саватчангиз ҳозирча бўш</h2>
                <p className="text-gray-400 mb-8">Сиз ҳали ҳеч нарса танламадингиз. Мазали таомлардан бирини танланг!</p>
                <Link
                    to="/menu"
                    className="px-8 py-3 bg-gold-500 text-black font-bold rounded-full hover:bg-gold-400 transition-colors"
                >
                    Таомномани кўриш
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-900 pt-28 pb-20 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <h1 className="text-3xl font-serif font-bold text-white mb-8">Сизнинг буюртмангиз</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cart.map((item) => (
                            <div key={item.id} className="bg-dark-800 rounded-xl p-4 flex items-center gap-4 border border-white/5 animate-fade-in-up">
                                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-grow">
                                    <h3 className="font-bold text-white text-lg">{item.name}</h3>
                                    <p className="text-gold-400 font-medium">{item.price.toLocaleString()}</p>
                                </div>

                                <div className="flex items-center gap-3 bg-dark-900 rounded-lg px-2 py-1">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="p-1 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="font-bold text-white w-4 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-red-500/70 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}

                        <button
                            onClick={clearCart}
                            className="text-sm text-gray-500 hover:text-white underline mt-4"
                        >
                            Саватни тозалаш
                        </button>
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-dark-800 rounded-2xl p-6 border border-white/5 sticky top-24">
                            <h3 className="text-xl font-bold text-white mb-6">Ҳисоб-китоб</h3>

                            <div className="space-y-3 text-gray-400 mb-6">
                                <div className="flex justify-between">
                                    <span>Жами қиймат</span>
                                    <span className="text-white">{total.toLocaleString()} сум</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Етказиб бериш</span>
                                    <span className="text-white text-green-400">10 000 сум</span>
                                </div>
                            </div>

                            <div className="border-t border-white/10 pt-4 mb-8">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-white text-lg">Умумий сумма</span>
                                    <span className="font-bold text-gold-400 text-2xl">{(total + 10000).toLocaleString()} сум</span>
                                </div>
                            </div>

                            <button
                                className="w-full bg-gold-500 hover:bg-gold-400 text-black font-bold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-gold-500/20 flex items-center justify-center gap-2 group"
                                onClick={() => setIsModalOpen(true)}
                            >
                                Буюртма бериш <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Checkout Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="bg-dark-900 rounded-2xl w-full max-w-md border border-white/10 shadow-2xl overflow-hidden relative">
                        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-dark-800">
                            <h3 className="text-xl font-serif font-bold text-white">Буюртмани расмийлаштириш</h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Исмингиз</label>
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Масалан: Алишер"
                                    className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Телефон рақам</label>
                                <input
                                    required
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="+998 90 123 45 67"
                                    className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Манзил</label>
                                <div className="flex gap-2">
                                    <input
                                        required
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        placeholder="Кўча ва уй рақами"
                                        className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleGetLocation}
                                        disabled={locationLoading}
                                        className="bg-dark-800 border border-white/10 text-gold-500 p-3 rounded-lg hover:bg-dark-700 hover:border-gold-500 transition-colors disabled:opacity-50"
                                        title="Жорий локацияни олиш"
                                    >
                                        {locationLoading ? <Loader2 className="animate-spin" size={24} /> : <MapPin size={24} />}
                                    </button>
                                </div>
                                {formData.latitude && (
                                    <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
                                        <CheckCircle size={12} /> Локация аниқланди
                                    </p>
                                )}
                            </div>

                            <div className="pt-4 space-y-3">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-gold-500 hover:bg-gold-400 text-black font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="animate-spin" /> Юборилмоқда...
                                        </>
                                    ) : (
                                        "Тасдиқлаш"
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    disabled={isSubmitting}
                                    className="w-full bg-transparent border border-white/10 hover:bg-white/5 text-gray-300 font-bold py-3 rounded-xl transition-all"
                                >
                                    Бекор қилиш
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;