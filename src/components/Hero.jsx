import { Shield, CheckCircle2, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="gradient-hero py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 rounded-2xl glass-effect mb-8 shadow-glow animate-glow">
            <Shield className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-foreground animate-fade-in">
            Protegé tu Hogar con
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent block mt-2">
              Seguridad y Confianza
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Obtené una cotización personalizada en minutos. Protección integral para tu patrimonio con las mejores coberturas del mercado.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            {[
              { icon: CheckCircle2, text: "Cotización Instantánea", delay: "0.3s" },
              { icon: Sparkles, text: "Sin Compromisos", delay: "0.4s" },
              { icon: CheckCircle2, text: "Asesoría Personalizada", delay: "0.5s" }
            ].map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-center gap-3 p-4 glass-effect rounded-lg hover:bg-primary/10 transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: item.delay }}
              >
                <item.icon className="h-5 w-5 text-primary" />
                <span className="font-medium text-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
