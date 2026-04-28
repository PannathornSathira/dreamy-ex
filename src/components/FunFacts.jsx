import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

export default function FunFacts({ config }) {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto w-full">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Profile Pictures */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="z-10"
            >
              <img
                src={config.profileImages.person1}
                alt="Profile 1"
                className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-8 border-white shadow-2xl"
              />
            </motion.div>
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="-ml-12 z-20"
            >
              <img
                src={config.profileImages.person2}
                alt="Profile 2"
                className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-8 border-white shadow-2xl"
              />
            </motion.div>
            
            {/* Heart in the middle */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
              viewport={{ once: true }}
              className="absolute z-30 bg-pink-500 text-white p-3 rounded-full shadow-lg"
            >
              <LucideIcons.Heart className="w-8 h-8 fill-current" />
            </motion.div>
          </div>
        </div>

        {/* Fun Facts Grid */}
        <div className="flex-1 w-full">
          <h3 className="text-3xl font-bold text-indigo-900 mb-8 text-center md:text-left">
            {config.funFactsTitle}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {config.funFacts.map((fact, index) => {
              const Icon = LucideIcons[fact.icon] || LucideIcons.Star;
              const bgColors = ['bg-orange-100', 'bg-blue-100', 'bg-purple-100', 'bg-green-100', 'bg-pink-100', 'bg-yellow-100'];
              const iconColors = ['text-orange-500', 'text-blue-500', 'text-purple-500', 'text-green-500', 'text-pink-500', 'text-yellow-600'];
              const bgColor = bgColors[index % bgColors.length];
              const iconColor = iconColors[index % iconColors.length];

              return (
                <motion.div
                  key={fact.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 6) * 0.1 }}
                  viewport={{ once: true }}
                  className={`${bgColor} rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow`}
                >
                  <Icon className={`w-8 h-8 sm:w-10 sm:h-10 ${iconColor} mb-2 sm:mb-3 flex-shrink-0`} />
                  <span className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">{fact.value}</span>
                  <span className="text-xs sm:text-sm font-medium text-gray-600">{fact.title}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
