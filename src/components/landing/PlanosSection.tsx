import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PlanosProps {
  onOpenModal: (type: 'matricula' | 'experimental', plano?: string) => void;
}

const planos = [
  {
    id: 'smart',
    name: 'Smart',
    price: '89,90',
    description: 'O essencial para começar',
    featured: false,
    features: [
      'Acesso à musculação',
      'Horário comercial (6h às 22h)',
      'Avaliação física mensal',
      'App de treinos',
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    price: '119,90',
    description: 'O mais vendido',
    featured: true,
    features: [
      'Acesso total 24h',
      'Todas as aulas coletivas',
      'Cadeira de massagem',
      'Levar 1 amigo por mês',
      'Armário exclusivo',
      'Avaliação física quinzenal',
    ],
  },
  {
    id: 'black',
    name: 'Black',
    price: '169,90',
    description: 'A elite do fitness',
    featured: false,
    features: [
      'Tudo do plano Gold',
      'Personal trainer incluso',
      'Acompanhamento nutricional',
      'Acesso VIP área de lutas',
      'Suplementos com desconto',
      'Toalhas e kit higiene',
    ],
  },
];

export function PlanosSection({ onOpenModal }: PlanosProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="planos" className="py-20 md:py-28 bg-card" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-foreground mb-4">
            Escolha Seu <span className="text-primary">Nível</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Sem fidelidade. Cancele quando quiser. Comece hoje.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {planos.map((plano, index) => (
            <motion.div
              key={plano.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={plano.featured ? 'md:-mt-4 md:mb-4' : ''}
            >
              <Card
                className={`h-full flex flex-col relative ${plano.featured
                  ? 'border-2 border-primary shadow-[0_0_30px_hsl(66_100%_50%/0.3)]'
                  : 'border-2 border-border/50 card-neon-hover'
                  }`}
              >
                {/* Featured Badge */}
                {plano.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-full px-12">
                    <div className="bg-neon text-black font-black uppercase tracking-widest text-xs py-1.5 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_hsl(66_100%_50%/0.5)]">
                      <Star className="w-3.5 h-3.5 fill-black" />
                      MAIS POPULAR
                    </div>
                  </div>
                )}

                <CardHeader className="text-center pt-10 pb-6">
                  <CardTitle className="text-2xl font-display font-bold text-foreground mb-2">
                    {plano.name}
                  </CardTitle>
                  <p className="text-gray-400 text-sm">{plano.description}</p>
                  <div className="mt-6 flex items-start justify-center">
                    <span className="text-gray-400 text-lg font-bold mt-1">R$</span>
                    <span className="text-6xl md:text-7xl font-display font-black text-foreground mx-1 tracking-tighter">
                      {plano.price.split(',')[0]}
                    </span>
                    <div className="flex flex-col items-start mt-2">
                      <span className="text-xl font-bold text-foreground">,90</span>
                      <span className="text-gray-400 text-xs uppercase font-bold">/mês</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-3 mb-8 flex-1">
                    {plano.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground/80 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => onOpenModal('matricula', plano.name)}
                    className={`w-full font-bold uppercase tracking-wider transition-all duration-300 transform ${plano.featured
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90 btn-neon-pulse hover:scale-105'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:border-primary border-2 border-transparent hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20'
                      }`}
                    size="lg"
                  >
                    Quero Este
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
