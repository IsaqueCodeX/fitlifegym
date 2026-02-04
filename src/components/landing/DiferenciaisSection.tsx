import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Dumbbell, Users, Swords } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const diferenciais = [
  {
    icon: Dumbbell,
    title: 'Musculação Hardcore',
    description:
      'Equipamentos de última geração, pesos livres de verdade e uma atmosfera que vai te empurrar além dos seus limites.',
  },
  {
    icon: Users,
    title: 'Aulas Coletivas Intensas',
    description:
      'Spinning, Funcional, HIIT e muito mais. Professores que não aceitam desculpas e turmas que vão te motivar.',
  },
  {
    icon: Swords,
    title: 'Área de Lutas/Boxe',
    description:
      'Ringue profissional, sacos de pancada e tatames para MMA, Muay Thai, Jiu-Jitsu e Boxe. Libere sua agressividade.',
  },
];

export function DiferenciaisSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-foreground mb-4">
            Por Que a <span className="text-primary">FitLife</span> É Diferente?
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Aqui você não vai encontrar desculpas. Só resultados.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {diferenciais.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="bg-card border-2 border-border/50 card-neon-hover h-full group">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-display font-bold text-foreground">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300 text-center text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
