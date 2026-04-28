import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const calculateTimeLeft = (startDate) => {
  const difference = +new Date() - +new Date(startDate);
  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }
  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
};

export default function HeroSky({ config }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(config.anniversaryDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(config.anniversaryDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.anniversaryDate]);

  return (
    <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center overflow-hidden py-20">
      {/* Background clouds pattern - using a CSS background trick */}
      <div 
        className="absolute inset-0 opacity-40 animate-pan-slow pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.8) 0%, transparent 60%)',
          backgroundSize: '200px 200px',
          backgroundPosition: '0 0, 100px 100px'
        }}
      />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center px-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-indigo-900 mb-4 drop-shadow-md">
          {config.heroHeader}
        </h1>
        <h2 className="text-xl md:text-3xl text-indigo-700 font-medium mb-12 drop-shadow-sm">
          {config.heroSubtitle}
        </h2>

        {/* Bubbly Count-Up Timer */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {[
            { label: 'วัน', value: timeLeft.days },
            { label: 'ชั่วโมง', value: timeLeft.hours },
            { label: 'นาที', value: timeLeft.minutes },
            { label: 'วินาที', value: timeLeft.seconds }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.5, type: 'spring', stiffness: 100 }}
              className="bg-white/80 backdrop-blur-md rounded-3xl p-6 w-32 md:w-40 flex flex-col items-center justify-center shadow-xl border-4 border-white"
            >
              <span className="text-5xl md:text-6xl font-bold text-pink-500 mb-2">
                {item.value}
              </span>
              <span className="text-lg md:text-xl font-medium text-gray-600">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
