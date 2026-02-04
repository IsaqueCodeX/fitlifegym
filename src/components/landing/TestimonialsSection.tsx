import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
    {
        name: 'Roberto Silva',
        role: 'Membro há 2 anos',
        text: 'A FitLife mudou minha vida. A estrutura é impecável e os treinadores realmente se importam com seu progresso. Perdi 15kg e ganhei massa muscular de verdade!',
        avatar: '/avatars/roberto.jpg',
        initials: 'RS',
    },
    {
        name: 'Carla Mendez',
        role: 'Membro há 6 meses',
        text: 'Nunca gostei de academia até conhecer a FitLife. As aulas de FitDance são incríveis e a energia do lugar é contagiante. Me sinto motivada todos os dias.',
        avatar: '/avatars/carla.jpg',
        initials: 'CM',
    },
    {
        name: 'Felipe Oliveira',
        role: 'Atleta Profissional',
        text: 'Precisava de um lugar com equipamentos de ponta para minha preparação. A FitLife tem tudo o que um atleta de alta performance precisa, 24 horas por dia.',
        avatar: '/avatars/felipe.jpg',
        initials: 'FO',
    },
];

export function TestimonialsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="resultados" className="py-20 bg-background border-t border-border/30" ref={ref}>
            <div className="container mx-auto px-4">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-foreground mb-4">
                        Resultados <span className="text-primary text-neon-glow">Reais</span>
                    </h2>
                    <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                        Histórias de quem transformou o corpo e a mente aqui dentro.
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <Card className="bg-card/50 border border-border/50 h-full hover:border-primary/50 transition-colors duration-300">
                                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                    <Avatar className="h-12 w-12 border-2 border-primary">
                                        <AvatarImage src={item.avatar} alt={item.name} />
                                        <AvatarFallback className="bg-primary/20 text-primary font-bold">
                                            {item.initials}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4 className="font-display font-bold text-foreground text-lg leading-none">
                                            {item.name}
                                        </h4>
                                        <span className="text-xs text-primary font-medium uppercase tracking-wider">
                                            {item.role}
                                        </span>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex mb-4" aria-label="Avaliação: 5 de 5 estrelas">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-4 h-4 text-primary fill-primary"
                                                aria-hidden="true"
                                            />
                                        ))}
                                    </div>
                                    <p className="text-gray-300 italic leading-relaxed">"{item.text}"</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
