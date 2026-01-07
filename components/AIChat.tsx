
import React, { useState } from 'react';
import { getCoffeeRecommendation } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const botResponse = await getCoffeeRecommendation(input);
    setMessages(prev => [...prev, { role: 'model', text: botResponse || '' }]);
    setIsLoading(false);
  };

  return (
    <section className="py-24 bg-white border-y border-[#D4AF37]/20">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-2">Exclusive Feature</span>
          <h2 className="text-4xl font-elegant text-brown-deep mb-4">AI Coffee Concierge</h2>
          <p className="text-gray-500 font-serif-body italic">"Ceritakan suasana hatimu, biarkan kecerdasan buatan kami merekomendasikan racikan terbaik untukmu."</p>
        </div>

        <div className="bg-cream border border-[#D4AF37]/30 shadow-2xl p-6 md:p-8 rounded-sm">
          <div className="h-[400px] overflow-y-auto mb-6 flex flex-col gap-4 pr-2 custom-scrollbar">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full opacity-40 text-brown-deep italic">
                <p>Tanyakan rekomendasi kopi hari ini...</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-lg shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#3E2723] text-white rounded-br-none' 
                    : 'bg-white border border-[#D4AF37]/20 text-[#3E2723] rounded-bl-none font-serif-body'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#D4AF37]/20 p-4 rounded-lg rounded-bl-none shadow-sm flex gap-2">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Saya sedang merasa lelah, butuh sesuatu yang segar..."
              className="flex-1 bg-white border border-[#D4AF37]/30 p-4 outline-none focus:border-[#D4AF37] transition-colors font-serif-body text-sm"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="px-8 bg-[#3E2723] text-white uppercase tracking-widest text-xs font-bold hover:bg-[#D4AF37] transition-all disabled:opacity-50"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIChat;
