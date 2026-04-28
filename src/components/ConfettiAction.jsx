import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Send } from 'lucide-react';

export default function ConfettiAction({ config }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleClick = () => {
    // Fire confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Open modal
    setIsModalOpen(true);
    setIsSent(false);
    setMessage('');
  };

  const handleSend = () => {
    if (message.trim()) {
      setIsSent(true);
      setTimeout(() => {
        setIsModalOpen(false);
      }, 2000);
    }
  };

  return (
    <>
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-lg md:text-xl px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 border-4 border-white whitespace-nowrap"
        >
          <Heart className="w-6 h-6 fill-white" />
          {config.actionButtonText}
        </motion.button>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl z-10 relative overflow-hidden border-8 border-pink-100"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {isSent ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    <Heart className="w-20 h-20 text-pink-500 fill-pink-500 mb-4" />
                  </motion.div>
                  <h4 className="text-2xl font-bold text-gray-800">
                    {config.modalSuccessMessage}
                  </h4>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-pink-100 p-3 rounded-full text-pink-500">
                      <Heart className="w-6 h-6 fill-current" />
                    </div>
                    <h4 className="text-2xl font-bold text-indigo-900">
                      {config.modalTitle}
                    </h4>
                  </div>
                  
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={config.modalPlaceholder}
                    className="w-full bg-gray-50 rounded-2xl p-4 border-2 border-transparent focus:border-pink-300 focus:bg-white transition-all outline-none resize-none h-32 text-gray-700"
                  />
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSend}
                    disabled={!message.trim()}
                    className={`
                      w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-colors
                      ${message.trim() 
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                    `}
                  >
                    <Send className="w-5 h-5" />
                    {config.modalSubmitText}
                  </motion.button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
