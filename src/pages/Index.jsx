import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { InsuranceForm } from "@/components/InsuranceForm";
import { History } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Coverage } from "@/components/Coverage";
import { Footer } from "@/components/Footer";

const STORAGE_KEY = "home-insurance-quotes";

const Index = () => {
  const navigate = useNavigate();
  const [selectedCoverage, setSelectedCoverage] = useState(null);

  const handleQuoteSubmit = (quote) => {
    try {
      const savedQuotes = localStorage.getItem(STORAGE_KEY);
      const quotes = savedQuotes ? JSON.parse(savedQuotes) : [];
      const updatedQuotes = [quote, ...quotes];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedQuotes));
    } catch (error) {
      console.error("Error guardando cotización:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero />

      <Coverage
        selectedCoverage={selectedCoverage}
        onSelectCoverage={setSelectedCoverage}
      />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background relative">
        <div className="absolute inset-0 bg-gradient-to-b from-card/20 to-background"></div>

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="mb-8 flex justify-end animate-fade-in">
            <button
              onClick={() => navigate("/historial")}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 glass-effect hover:shadow-glow border border-primary/30 hover:border-primary h-11 px-6 py-2 text-foreground hover:text-primary group"
            >
              <History className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
              Ver Historial
            </button>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <InsuranceForm
              onQuoteSubmit={handleQuoteSubmit}
              preselectedCoverage={selectedCoverage}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
