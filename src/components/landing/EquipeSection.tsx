import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

import trainerMarcos from '@/assets/trainer-marcos.jpg';
import trainerAna from '@/assets/trainer-ana.jpg';
import trainerRafael from '@/assets/trainer-rafael.jpg';
import trainerCarla from '@/assets/trainer-carla.jpg';

const trainers = [
  {
    name: 'Marcos Silva',
    specialty: 'Especialista em Hipertrofia',
    image: trainerMarcos,
  },
  {
    name: 'Ana Costa',
    specialty: 'Personal & Funcional',
    image: trainerAna,
  },
  {
    name: 'Rafael Santos',
    specialty: 'Instrutor de Lutas',
    image: trainerRafael,
  },
  {
    name: 'Carla Ferreira',
    specialty: 'CrossFit & HIIT',
    image: trainerCarla,
  },
];

export function EquipeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="equipe" className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-foreground mb-4">
            Quem Vai Te <span className="text-primary">Guiar</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Profissionais certificados que vivem o que pregam.
          </p>
        </motion.div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-lg"
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={`${trainer.name} - ${trainer.specialty} na Academia FitLife`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80" />

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-lg font-display font-bold text-foreground mb-1">
                  {trainer.name}
                </h3>
                <p className="text-sm text-primary">{trainer.specialty}</p>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-colors duration-300 rounded-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
