import React, { useState, useEffect, useRef } from 'react';
import { X, Minus, Plus, MessageCircle } from 'lucide-react';
import anime from 'animejs';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [details, setDetails] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Animate Overlay
      anime({
        targets: overlayRef.current,
        opacity: [0, 1],
        duration: 300,
        easing: 'linear'
      });

      // Animate Modal
      anime({
        targets: modalRef.current,
        scale: [0.8, 1],
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 400,
        delay: 100,
        easing: 'easeOutExpo'
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const updateQuantity = (change: number) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = 
      `*New Order for Banana Bites!* 🍌\n\n` +
      `*Customer Details:*\n` +
      `Name: ${details.name}\n` +
      `Phone: ${details.phone}\n` +
      `Address: ${details.address}\n\n` +
      `*Order Summary:*\n` +
      `Item: Premium Banana Bites Pack\n` +
      `Quantity: ${quantity}\n\n` +
      `Please confirm my order!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=923312316627&text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        ref={overlayRef}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={onClose}
      ></div>
      
      <div 
        ref={modalRef}
        className="relative bg-cream w-full max-w-md rounded-2xl shadow-2xl overflow-hidden opacity-0"
      >
        {/* Header */}
        <div className="bg-forest p-5 flex justify-between items-center text-white">
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
            <span className="text-banana">🍌</span> Your Order
          </h2>
          <button 
            onClick={onClose} 
            className="bg-white/10 hover:bg-white/20 p-1 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Product & Quantity */}
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-brown/10 shadow-sm">
            <div>
              <h3 className="font-bold text-brown text-lg">Banana Bites Pack</h3>
              <p className="text-sm text-brown/60">Original Crisp • 150g</p>
            </div>
            <div className="flex items-center gap-3 bg-cream rounded-lg p-1.5 border border-brown/10">
              <button 
                type="button"
                onClick={() => updateQuantity(-1)}
                className="p-1 hover:text-forest transition-colors disabled:opacity-30"
                disabled={quantity <= 1}
              >
                <Minus size={18} />
              </button>
              <span className="font-bold text-brown w-6 text-center text-lg">{quantity}</span>
              <button 
                type="button"
                onClick={() => updateQuantity(1)}
                className="p-1 hover:text-forest transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-brown mb-1.5">Full Name</label>
              <input
                required
                type="text"
                name="name"
                value={details.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg border border-brown/20 bg-white focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 transition-all placeholder-brown/30 text-brown"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-brown mb-1.5">Phone Number</label>
              <input
                required
                type="tel"
                name="phone"
                value={details.phone}
                onChange={handleChange}
                placeholder="0331 2316627"
                className="w-full px-4 py-3 rounded-lg border border-brown/20 bg-white focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 transition-all placeholder-brown/30 text-brown"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-brown mb-1.5">Delivery Address</label>
              <textarea
                required
                name="address"
                value={details.address}
                onChange={handleChange}
                rows={2}
                placeholder="House, Street, City..."
                className="w-full px-4 py-3 rounded-lg border border-brown/20 bg-white focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 transition-all resize-none placeholder-brown/30 text-brown"
              />
            </div>
          </div>

          {/* Action */}
          <button 
            type="submit"
            className="w-full bg-banana text-brown font-bold py-4 rounded-xl shadow-lg hover:bg-yellow-400 transform hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-lg"
          >
            <MessageCircle size={24} />
            Order via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default CartModal;