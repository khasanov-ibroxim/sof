// @ts-ignore
import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, ChefHat, Loader2, Sparkles } from 'lucide-react';
import { askChefAI } from '../services/geminiService';
import { MenuItem } from '../types';

interface AIChefProps {
    menuItems: MenuItem[];
}

const AIChef: React.FC<AIChefProps> = ({ menuItems }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
        { sender: 'bot', text: 'Ассалому алайкум! Мен Шеф Sof ман. Сизга қандай мазали таом тавсия қилай?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const toggleChat = () => setIsOpen(!isOpen);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    // @ts-ignore
    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = input;
        setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
        setInput('');
        setLoading(true);

        const menuContext = menuItems.map(i => `${i.name} ($${i.price}): ${i.description}`).join('\n');

        const response = await askChefAI(userMessage, menuContext);

        setMessages((prev) => [...prev, { sender: 'bot', text: response }]);
        setLoading(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            <button
                onClick={toggleChat}
                className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-gold-600 to-gold-400 text-black p-4 rounded-full shadow-xl shadow-gold-500/20 hover:scale-110 transition-transform duration-300 flex items-center gap-2 group"
            >
                <ChefHat className="w-6 h-6" />
                <span className="font-bold hidden group-hover:inline-block transition-all duration-300">Шефдан сўранг</span>
                <div className="absolute -top-1 -right-1">
             <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
                </div>
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-6 w-[90vw] md:w-96 h-[500px] bg-dark-900 border border-gold-500/30 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden animate-fade-in-up">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-dark-800 to-dark-900 p-4 border-b border-white/10 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <div className="bg-gold-500/20 p-2 rounded-full">
                                <Sparkles className="w-5 h-5 text-gold-400" />
                            </div>
                            <div>
                                <h3 className="font-serif font-bold text-white">Шеф Sof (AI)</h3>
                                <p className="text-xs text-green-400 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                    Онлайн
                                </p>
                            </div>
                        </div>
                        <button onClick={toggleChat} className="text-gray-400 hover:text-white transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-dark-900/50">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                                        msg.sender === 'user'
                                            ? 'bg-gold-600 text-black rounded-tr-none font-medium'
                                            : 'bg-dark-800 text-gray-200 border border-white/10 rounded-tl-none'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-dark-800 p-3 rounded-2xl rounded-tl-none border border-white/10 flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                                    <span className="text-xs text-gray-400">Шеф ўйламоқда...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 bg-dark-800 border-t border-white/10">
                        <div className="flex items-center gap-2 bg-dark-900 rounded-xl px-4 py-2 border border-white/10 focus-within:border-gold-500/50 transition-colors">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Аччиқроқ таом тавсия қилинг..."
                                className="bg-transparent border-none outline-none text-white w-full placeholder-gray-500 text-sm"
                            />
                            <button
                                onClick={handleSend}
                                disabled={loading || !input.trim()}
                                className="text-gold-400 hover:text-gold-300 disabled:opacity-50 transition-colors"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AIChef;