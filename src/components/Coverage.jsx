import { Shield, Home, Building2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import planBasico from "@/assets/plan-basico.png";
import planFull from "@/assets/plan-full.png";
import planPremium from "@/assets/plan-premium.png";

export const Coverage = ({ selectedCoverage, onSelectCoverage }) => {
  const plans = [
    {
      id: "basico",
      name: "Básico",
      description: "Protección esencial para tu hogar",
      image: planBasico,
      icon: Home,
      accent: "from-primary/20 to-primary/5",
      features: [
        "Incendio y explosión",
        "Daños por agua",
        "Robo hasta $500.000",
        "Responsabilidad civil básica",
      ],
    },
    {
      id: "full",
      name: "Full",
      description: "Cobertura completa y confiable",
      image: planFull,
      icon: Shield,
      accent: "from-accent/20 to-accent/5",
      features: [
        "Todo del plan básico",
        "Robo hasta $2.000.000",
        "Fenómenos naturales",
        "Daños eléctricos",
        "Responsabilidad civil ampliada",
      ],
      highlighted: true,
    },
    {
      id: "premium",
      name: "Premium",
      description: "Máxima protección para tu patrimonio",
      image: planPremium,
      icon: Building2,
      accent: "from-primary/30 to-accent/10",
      features: [
        "Todo del plan full",
        "Robo hasta $5.000.000",
        "Objetos de valor",
        "Cristales y vidrios",
        "Asistencia 24/7",
        "Cobertura internacional",
      ],
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Planes de Cobertura
          </h2>
          <p className="text-xl text-muted-foreground">
            Elegí el plan que mejor se adapte a tus necesidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const isSelected = selectedCoverage === plan.id;
            return (
              <div
                key={plan.id}
                onClick={() => onSelectCoverage && onSelectCoverage(plan.id)}
                className={cn(
                  "group relative glass-effect rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-500 hover:scale-105 animate-fade-in border border-border/50 hover:border-primary/50 cursor-pointer",
                  plan.highlighted && "border-primary/70 shadow-glow",
                  isSelected && "ring-4 ring-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.6)] scale-105"
                )}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.accent} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold shadow-glow animate-glow">
                    Más Popular
                  </div>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <plan.icon className="h-10 w-10 text-primary" />
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl mb-6 shadow-lg">
                    <img
                      src={plan.image}
                      alt={`Plan ${plan.name}`}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>

                  <h3 className="text-3xl font-bold mb-3 text-foreground text-center group-hover:text-primary transition-colors duration-300">
                    Plan {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6 text-center">
                    {plan.description}
                  </p>

                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-sm group/item hover:translate-x-1 transition-transform duration-200"
                      >
                        <Check className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {isSelected && (
                    <p className="mt-4 text-xs text-primary text-center">
                      Plan seleccionado
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      
    </section>
  );
};
