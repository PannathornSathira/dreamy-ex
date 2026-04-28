import React from 'react';
import { motion } from 'framer-motion';

export default function StickyNotes({ config }) {
  const rotations = ['-rotate-1', 'rotate-2', '-rotate-2', 'rotate-1'];

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto w-full">
      <h3 className="text-4xl font-bold text-center text-indigo-900 mb-16 drop-shadow-sm">
        {config.stickyNotesTitle}
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {config.stickyNotes.map((note, index) => {
          const rotationClass = rotations[index % rotations.length];
          return (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`
                ${note.color} ${rotationClass}
                p-6 rounded-br-3xl rounded-tl-lg rounded-tr-lg rounded-bl-lg
                shadow-md hover:shadow-xl hover:-translate-y-2 hover:rotate-0
                transition-all duration-300 aspect-square flex items-center justify-center
                cursor-pointer relative overflow-hidden
              `}
            >
              {/* Optional: Add a subtle tape or pin effect at the top */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-white/40 -rotate-3 rounded-sm shadow-sm" />
              
              <p className="text-center font-medium text-gray-800 text-xl leading-relaxed">
                {note.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
