import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Trash2, Calendar, MapPin, User, Phone } from "lucide-react";

const STORAGE_KEY = "home-insurance-quotes";

const History = () => {
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    const savedQuotes = localStorage.getItem(STORAGE_KEY);
    if (savedQuotes) {
      setQuotes(JSON.parse(savedQuotes));
    }
  }, []);

  const handleDelete = (id) => {
    const updated = quotes.filter((q) => q.id !== id);
    setQuotes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    toast.success("Cotización eliminada con éxito.", {
      style: {
        background: "#02222e",
        color: "#67e8f9",
        border: "1px solid #0e7490",
      },
    });
  };

  const handleResetAll = () => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-cyan-100">
            ¿Querés borrar <strong>todas las cotizaciones guardadas</strong>?
          </p>
          <div className="flex justify-end gap-3 mt-1">
            <button
              onClick={() => {
                setQuotes([]);
                localStorage.removeItem(STORAGE_KEY);
                toast.dismiss(t);
                toast.success("Historial eliminado correctamente.", {
                  style: {
                    background: "#02222e",
                    color: "#67e8f9",
                    border: "1px solid #0e7490",
                  },
                });
              }}
              className="px-3 py-1 text-xs rounded-md bg-red-600 hover:bg-red-700 text-white"
            >
              Confirmar
            </button>
            <button
              onClick={() => {
                toast.dismiss(t);
                toast("Operación cancelada.", {
                  style: { background: "#333", color: "#eee" },
                });
              }}
              className="px-3 py-1 text-xs rounded-md bg-gray-700 hover:bg-gray-600 text-white"
            >
              Cancelar
            </button>
          </div>
        </div>
      ),
      {
        style: {
          background: "#032027",
          color: "#e0faff",
          border: "1px solid #0891b2",
        },
        duration: 4000,
      }
    );
  };

  const lastQuote = quotes[0];

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-cyan-400">
            Historial de Cotizaciones
          </h1>
          <p className="text-sm text-muted-foreground">
            Visualizá o gestioná tus cotizaciones anteriores
          </p>
        </div>

        <div className="flex gap-2 mt-4 sm:mt-0">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Volver
          </button>
          <button
            onClick={handleResetAll}
            disabled={!quotes.length}
            className="inline-flex items-center gap-2 rounded-md bg-destructive text-destructive-foreground px-4 py-2 text-sm font-medium hover:bg-destructive/90 disabled:opacity-50 transition-colors"
          >
            <Trash2 className="h-4 w-4" /> Borrar Todo
          </button>
        </div>
      </div>

      {quotes.length > 0 && lastQuote && (
        <div className="relative mb-8 border border-cyan-500/40 bg-gradient-to-br from-cyan-950/50 to-cyan-900/30 text-cyan-100 rounded-xl p-6 text-center shadow-lg animate-fade-up">
          <h2 className="text-2xl font-bold text-cyan-400 mb-3 flex justify-center items-center gap-2">
            Última Cotización
          </h2>

          <div className="w-28 h-[2px] mx-auto mb-4 bg-gradient-to-r from-cyan-500 via-cyan-300 to-cyan-500 rounded-full shadow-glow"></div>

          <button
            onClick={() => handleDelete(lastQuote.id)}
            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Trash2 className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <p>
              <span className="font-semibold text-cyan-300">Nombre:</span>{" "}
              {lastQuote.nombre}
            </p>
            <p>
              <span className="font-semibold text-cyan-300">Ubicación:</span>{" "}
              {lastQuote.ubicacion}
            </p>
            <p>
              <span className="font-semibold text-cyan-300">Propiedad:</span>{" "}
              {lastQuote.propiedad}
            </p>
            <p>
              <span className="font-semibold text-cyan-300">Cobertura:</span>{" "}
              {lastQuote.cobertura}
            </p>
            <p>
              <span className="font-semibold text-cyan-300">Tamaño:</span>{" "}
              {lastQuote.metros} m²
            </p>
            <p>
              <span className="font-semibold text-cyan-300">
                Valor estimado:
              </span>{" "}
              ARS {lastQuote.valor?.toLocaleString("es-AR")}
            </p>
            <p>
              <span className="font-semibold text-cyan-300">Edad:</span>{" "}
              {lastQuote.edad} años
            </p>
            <p>
              <span className="font-semibold text-cyan-300">Teléfono:</span>{" "}
              {lastQuote.telefono}
            </p>
          </div>

          <div className="mt-5 border-t border-cyan-800 pt-4">
            <p className="text-lg font-semibold">
              Costo anual estimado:{" "}
              <span className="text-2xl text-cyan-400 font-bold">
                ARS {lastQuote.precioEstimado?.toLocaleString("es-AR")}
              </span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Fecha: {new Date(lastQuote.fecha).toLocaleDateString("es-AR")}
            </p>
          </div>
        </div>
      )}

      {quotes.length === 0 ? (
        <div className="text-center py-16 border rounded-lg bg-card shadow-sm text-muted-foreground">
          No hay cotizaciones guardadas.
        </div>
      ) : (
        <div className="grid gap-5 max-w-4xl mx-auto">
          {quotes.slice(1).map((q) => (
            <div
              key={q.id}
              className="border border-cyan-700/30 bg-card rounded-lg shadow-md hover:shadow-lg transition-all p-6 animate-fade-up"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-cyan-300 flex items-center gap-2">
                    <User className="h-5 w-5 text-cyan-500" /> {q.nombre}
                  </h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4" /> {q.ubicacion}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(q.id)}
                  className="rounded-md hover:bg-accent hover:text-accent-foreground p-2 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <p>
                  <span className="font-medium text-foreground">
                    Propiedad:
                  </span>{" "}
                  {q.propiedad}
                </p>
                <p>
                  <span className="font-medium text-foreground">Estado:</span>{" "}
                  {q.estado}
                </p>
                <p>
                  <span className="font-medium text-foreground">
                    Cobertura:
                  </span>{" "}
                  {q.cobertura}
                </p>
                <p>
                  <span className="font-medium text-foreground">Tenencia:</span>{" "}
                  {q.tenencia}
                </p>
                <p>
                  <span className="font-medium text-foreground">Tamaño:</span>{" "}
                  {q.metros} m²
                </p>
                <p>
                  <span className="font-medium text-foreground">
                    Valor estimado:
                  </span>{" "}
                  ARS {parseInt(q.valor).toLocaleString("es-AR")}
                </p>
                <p>
                  <span className="font-medium text-foreground">Edad:</span>{" "}
                  {q.edad} años
                </p>
                <p className="flex items-center gap-1">
                  <Phone className="h-4 w-4 text-muted-foreground" />{" "}
                  {q.telefono}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t">
                <p className="text-2xl font-bold text-cyan-400">
                  ARS{" "}
                  {q?.precioEstimado
                    ? q.precioEstimado.toLocaleString("es-AR")
                    : q?.estimatedPrice
                    ? q.estimatedPrice.toLocaleString("es-AR")
                    : "0"}{" "}
                  / año
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                  <Calendar className="h-3 w-3" />{" "}
                  {q.fecha
                    ? new Date(q.fecha).toLocaleDateString("es-AR")
                    : q.date
                    ? new Date(q.date).toLocaleDateString("es-AR")
                    : "-"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
