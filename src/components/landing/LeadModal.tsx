import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'matricula' | 'experimental';
  selectedPlan?: string;
}

export function LeadModal({ isOpen, onClose, type, selectedPlan }: LeadModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    plano: selectedPlan || '',
    horario: '',
  });

  const isMatricula = type === 'matricula';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envio
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Salvar no localStorage para demonstração
    const leads = JSON.parse(localStorage.getItem('fitlife_leads') || '[]');
    leads.push({
      ...formData,
      type,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('fitlife_leads', JSON.stringify(leads));

    toast({
      title: '🎉 Sucesso!',
      description: isMatricula
        ? 'Recebemos seu interesse! Em breve entraremos em contato.'
        : 'Sua aula experimental está agendada! Aguarde nosso contato.',
    });

    setIsSubmitting(false);
    setFormData({ nome: '', email: '', telefone: '', plano: '', horario: '' });
    onClose();
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers
        .replace(/^(\d{2})/, '($1) ')
        .replace(/(\d{5})(\d)/, '$1-$2');
    }
    return value.slice(0, 15);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display font-black text-foreground">
            {isMatricula ? 'Matrícula Zero' : 'Aula Experimental'}
          </DialogTitle>
          <DialogDescription className="text-foreground/60">
            {isMatricula
              ? 'Preencha seus dados e ganhe matrícula grátis!'
              : 'Agende sua aula experimental gratuita!'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-foreground">
              Nome completo
            </Label>
            <Input
              id="nome"
              placeholder="Seu nome"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
              className="bg-background border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {isMatricula && (
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-background border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="telefone" className="text-foreground">
              Telefone / WhatsApp
            </Label>
            <Input
              id="telefone"
              type="tel"
              placeholder="(11) 99999-9999"
              value={formData.telefone}
              onChange={(e) =>
                setFormData({ ...formData, telefone: formatPhone(e.target.value) })
              }
              required
              className="bg-background border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {isMatricula && (
            <div className="space-y-2">
              <Label htmlFor="plano" className="text-foreground">
                Plano de interesse
              </Label>
              <Select
                value={formData.plano}
                onValueChange={(value) => setFormData({ ...formData, plano: value })}
              >
                <SelectTrigger className="bg-background border-border text-foreground">
                  <SelectValue placeholder="Selecione um plano" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Smart">Plano Smart - R$ 89,90</SelectItem>
                  <SelectItem value="Gold">Plano Gold - R$ 119,90</SelectItem>
                  <SelectItem value="Black">Plano Black - R$ 169,90</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {!isMatricula && (
            <div className="space-y-2">
              <Label htmlFor="horario" className="text-foreground">
                Melhor horário para aula
              </Label>
              <Select
                value={formData.horario}
                onValueChange={(value) => setFormData({ ...formData, horario: value })}
              >
                <SelectTrigger className="bg-background border-border text-foreground">
                  <SelectValue placeholder="Selecione um horário" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="manha">Manhã (6h - 12h)</SelectItem>
                  <SelectItem value="tarde">Tarde (12h - 18h)</SelectItem>
                  <SelectItem value="noite">Noite (18h - 22h)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:bg-primary/90 h-12"
          >
            {isSubmitting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
              />
            ) : isMatricula ? (
              'Garantir Matrícula Zero'
            ) : (
              'Agendar Aula Grátis'
            )}
          </Button>

          <p className="text-xs text-foreground/50 text-center">
            Ao enviar, você concorda em receber contato da Academia FitLife.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
