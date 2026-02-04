import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import ctaImage from '@/assets/cta-ropes.jpg';

interface CTASectionProps {
  onOpenModal: (type: 'matricula' | 'experimental') => void;
}

export function CTASection({ onOpenModal }: CTASectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Parallax Background */}
      <div
        className="absolute inset-0 parallax-bg"
        style={{ backgroundImage: `url(${ctaImage})` }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-foreground mb-6 leading-tight">
            Ainda Com Dúvidas?{' '}
            <span className="text-primary text-neon-glow block mt-2">
              Não Perca Tempo.
            </span>
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 mb-10 max-w-xl mx-auto">
            Venha conhecer nossa estrutura pessoalmente. Sua primeira aula é por nossa conta.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Button
              onClick={() => onOpenModal('experimental')}
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg uppercase tracking-wider px-10 py-6 h-auto whitespace-normal leading-tight text-center transition-all duration-300 transform hover:scale-105"
            >
              Agendar Aula Experimental Grátis
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
