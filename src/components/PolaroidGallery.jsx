import React from 'react';
import { motion } from 'framer-motion';

export default function PolaroidGallery({ config }) {
  // Rotations pattern to scatter the polaroids
  const rotations = ['rotate-3', '-rotate-2', 'rotate-1', '-rotate-3'];

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto w-full">
      <h3 className="text-4xl font-bold text-center text-indigo-900 mb-16 drop-shadow-sm">
        {config.galleryTitle}
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {config.polaroids.map((polaroid, index) => {
          const rotationClass = rotations[index % rotations.length];
          
          return (
            <motion.div
              key={polaroid.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`
                bg-white p-3 pb-8 md:p-4 md:pb-12 shadow-xl 
                ${rotationClass} 
                hover:-translate-y-4 hover:rotate-0 hover:shadow-2xl hover:z-10
                transition-all duration-300 ease-bounce cursor-pointer
              `}
            >
              <div className="overflow-hidden bg-gray-100 aspect-square mb-4 border border-gray-200">
                <img
                  src={polaroid.image}
                  alt={polaroid.caption}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <p className="text-center font-medium text-gray-700 text-lg handwriting-style">
                {polaroid.caption}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
