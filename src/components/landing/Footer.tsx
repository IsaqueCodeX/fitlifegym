import { Instagram, MessageCircle, MapPin, Clock, Phone, ArrowUp } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-black border-t border-border/30 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          {/* Column 1 - Logo & Address */}
          <div>
            <h3 className="text-2xl font-display font-black text-primary text-neon-glow mb-6">
              FITLIFE
            </h3>
            <div className="flex items-start gap-3 text-foreground/70">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
              <p>
                Rua das Academias, 1500
                <br />
                Centro - São Paulo, SP
                <br />
                CEP: 01234-567
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4 text-foreground/70">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <p>(11) 99999-9999</p>
            </div>
          </div>

          {/* Column 2 - Hours */}
          <div>
            <h4 className="text-lg font-display font-bold text-foreground mb-6 uppercase">
              Horário de Funcionamento
            </h4>
            <div className="space-y-3 text-foreground/70">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Segunda a Sexta</p>
                  <p>Aberto 24 horas</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Sábado</p>
                  <p>06:00 às 22:00</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Domingo e Feriados</p>
                  <p>08:00 às 18:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3 - Social */}
          <div>
            <h4 className="text-lg font-display font-bold text-foreground mb-6 uppercase">
              Redes Sociais
            </h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Siga-nos no Instagram"
                className="w-12 h-12 rounded-full bg-card border-2 border-border/50 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fale conosco no WhatsApp"
                className="w-12 h-12 rounded-full bg-card border-2 border-border/50 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
            <p className="text-foreground/50 text-sm mt-6">
              Resposta rápida pelo WhatsApp!
              <br />
              Atendimento de seg a sex, 8h às 20h.
            </p>
          </div>

          <div className="col-span-1 md:col-span-3 mt-8 mb-8">
            <div className="w-full h-64 bg-gray-900 rounded-lg overflow-hidden border border-border/30 relative grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197586029227!2d-46.6568285!3d-23.5630386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c97796!2sAv.%20Paulista%2C%201578%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-200!5e0!3m2!1spt-BR!2sbr!4v1689265432123!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-2 border-primary/20 rounded-lg"></div>
            </div>
          </div>

        </div>

      </div>

      {/* Scroll To Top & Copyright */}
      <div className="border-t border-border/30 pt-8 flex flex-col items-center gap-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex flex-col items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
        >
          <div className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
            <ArrowUp className="w-5 h-5" />
          </div>
          <span className="text-xs uppercase tracking-widest font-bold">Voltar ao Topo</span>
        </button>

        <p className="text-foreground/50 text-sm text-center">
          © {currentYear} Academia FitLife - Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
