import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Maximize2, Clock, Car } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  delay: number;
}

function StatItem({ icon, value, label, delay }: StatItemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (isInView) {
      // Extrair número do valor
      const numericMatch = value.match(/\d+/);
      if (numericMatch) {
        const targetNum = parseInt(numericMatch[0]);
        const duration = 2000;
        const steps = 60;
        const increment = targetNum / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= targetNum) {
            setDisplayValue(value);
            clearInterval(timer);
          } else {
            setDisplayValue(value.replace(/\d+/, Math.floor(current).toString()));
          }
        }, duration / steps);
        return () => clearInterval(timer);
      } else {
        setDisplayValue(value);
      }
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center gap-3 p-6"
    >
      <div className="text-primary">{icon}</div>
      <span className="text-2xl md:text-3xl font-display font-black text-foreground">
        {displayValue}
      </span>
      <span className="text-sm text-foreground/70 uppercase tracking-wider text-center">
        {label}
      </span>
    </motion.div>
  );
}

export function StatsBar() {
  const stats = [
    {
      icon: <Maximize2 size={32} />,
      value: '1500m²',
      label: 'De Área Pura',
    },
    {
      icon: <Clock size={32} />,
      value: '24H',
      label: 'Aberto Sempre',
    },
    {
      icon: <Car size={32} />,
      value: 'GRÁTIS',
      label: 'Estacionamento',
    },
  ];

  return (
    <section className="bg-card border-y border-border/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/30">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
