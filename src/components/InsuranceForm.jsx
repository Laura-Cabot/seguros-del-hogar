import { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Calculator } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  datosPropiedad,
  datosUbicacion,
  datosEstado,
  datosTenencia,
  datosCobertura,
  costoM2,
} from "@/data/data";

export const InsuranceForm = ({ onQuoteSubmit, preselectedCoverage = "" }) => {
  const [isCalculating, setIsCalculating] = useState(false);

  const coberturaMap = {
    basico: "Básico",
    full: "Plus",
    premium: "Premium",
  };

  const validationSchema = Yup.object({
    ubicacion: Yup.string().required("La ubicación es requerida"),
    propiedad: Yup.string().required("El tipo de propiedad es requerido"),
    estado: Yup.string().required("El estado de la propiedad es requerido"),
    tenencia: Yup.string().required("La tenencia es requerida"),
    cobertura: Yup.string().required("El tipo de cobertura es requerido"),
    metros: Yup.number()
      .typeError("Debe ingresar un número válido")
      .required("Los m² son requeridos")
      .positive("Debe ser positivo")
      .min(10, "Debe tener al menos 10 m²"),
    valor: Yup.number()
      .typeError("Debe ingresar un número válido")
      .required("El valor estimado es requerido")
      .positive("Debe ser positivo")
      .min(25000000, "Debe ser al menos de 25.000.000"),
    edad: Yup.number()
      .typeError("Debe ser un número")
      .required("La edad es requerida")
      .min(18, "Debe ser mayor de 18 años")
      .max(99, "Edad inválida"),
    telefono: Yup.string()
      .required("El teléfono es requerido")
      .matches(/^[0-9]{10,18}$/, "Debe tener entre 10 y 18 dígitos numéricos"),
    nombre: Yup.string()
      .required("El nombre es requerido")
      .matches(
        /^(?=.{5,}$)([A-Za-zÁÉÍÓÚáéíóúñÑ]+(?:\s+[A-Za-zÁÉÍÓÚáéíóúñÑ]+)+)$/,
        "Debe ingresar nombre y apellido válidos"
      ),
  });

  const calcularPrecio = (values) => {
    const prop = datosPropiedad.find((p) => p.tipo === values.propiedad);
    const ubic = datosUbicacion.find((u) => u.tipo === values.ubicacion);
    const est = datosEstado.find((e) => e.tipo === values.estado);
    const ten = datosTenencia.find((t) => t.tipo === values.tenencia);
    const cob = datosCobertura.find((c) => c.tipo === values.cobertura);

    const factorTotal =
      (prop?.factor || 1) *
      (ubic?.factor || 1) *
      (est?.factor || 1) *
      (ten?.factor || 1) *
      (cob?.factor || 1);

    const base = costoM2 * parseFloat(values.metros || 0);
    return Math.round(base * factorTotal);
  };

  const handleSubmit = (values, { resetForm }) => {
    setIsCalculating(true);
    setTimeout(() => {
      const estimatedPrice = calcularPrecio(values);
      const quote = {
        ...values,
        id: Date.now().toString(),
        fecha: new Date().toISOString(),
        precioEstimado: estimatedPrice,
      };

      onQuoteSubmit(quote);

      toast.custom(() => (
        <div className="relative text-center px-4 py-3 rounded-xl bg-cyan-950/40 backdrop-blur-sm border border-cyan-700/40 mt-2 shadow-[0_0_20px_rgba(0,255,255,0.15)] overflow-hidden">
          <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

          <div className="relative z-10">
            <p className="text-base mb-2 text-muted-foreground">
              El costo anual estimado de tu seguro es:
            </p>
            <p className="text-3xl font-extrabold text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]">
              ARS {estimatedPrice.toLocaleString("es-AR")}
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Nº de referencia:{" "}
              <span className="text-cyan-300">{quote.id}</span>
            </p>
          </div>
        </div>
      ));

      resetForm();
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="rounded-2xl border border-cyan-800/30 bg-gradient-to-b from-[#0d1117] to-[#0a1b22] text-card-foreground shadow-[0_0_40px_rgba(0,255,255,0.1)] transition-all hover:shadow-[0_0_60px_rgba(0,255,255,0.15)] duration-500">
      <div className="flex flex-col space-y-2 p-8 text-center">
        <h3 className="text-3xl font-bold leading-none tracking-tight text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]">
          Cotización de Seguro del Hogar
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Completá los datos para obtener tu cotización personalizada en
          segundos.
        </p>
      </div>

      <div className="p-8 pt-0">
        <Formik
          initialValues={{
            ubicacion: "",
            propiedad: "",
            estado: "",
            tenencia: "",
            cobertura: coberturaMap[preselectedCoverage] || "",

            metros: "",
            valor: "",
            edad: "",
            telefono: "",
            nombre: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
          validateOnChange={true}
          validateOnBlur={false}
        >
          {({ errors, values, handleChange, submitCount }) => (
            <Form className="space-y-6">
              <Field
                type="hidden"
                name="cobertura"
                value={preselectedCoverage}
              />

              {[
                {
                  name: "ubicacion",
                  label: "Ubicación",
                  options: datosUbicacion,
                },
                {
                  name: "propiedad",
                  label: "Tipo de Propiedad",
                  options: datosPropiedad,
                },
              ].map(({ name, label, options }) => (
                <div key={name} className="space-y-2">
                  <label
                    htmlFor={name}
                    className="text-sm font-medium flex justify-between"
                  >
                    {label} <span className="text-red-500">*</span>
                  </label>
                  <Field
                    as="select"
                    name={name}
                    id={name}
                    className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <option value="">Seleccioná {label.toLowerCase()}</option>
                    {options.map((o) => (
                      <option key={o.tipo} value={o.tipo}>
                        {o.tipo}
                      </option>
                    ))}
                  </Field>
                  {submitCount > 0 && errors[name] && (
                    <p className="text-sm text-destructive">{errors[name]}</p>
                  )}
                </div>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { name: "estado", label: "Estado", options: datosEstado },
                  {
                    name: "tenencia",
                    label: "Tenencia",
                    options: datosTenencia,
                  },
                ].map(({ name, label, options }) => (
                  <div key={name} className="space-y-2">
                    <label
                      htmlFor={name}
                      className="text-sm font-medium flex justify-between"
                    >
                      {label} <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as="select"
                      name={name}
                      id={name}
                      className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <option value="">Seleccioná {label.toLowerCase()}</option>
                      {options.map((o) => (
                        <option key={o.tipo} value={o.tipo}>
                          {o.tipo}
                        </option>
                      ))}
                    </Field>
                    {submitCount > 0 && errors[name] && (
                      <p className="text-sm text-destructive">{errors[name]}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    name: "metros",
                    label: "Metros Cuadrados",
                    placeholder: "Ej: 120",
                  },
                  {
                    name: "valor",
                    label: "Valor Estimado (ARS)",
                    placeholder: "Ej: 50000000",
                  },
                ].map(({ name, label, placeholder }) => (
                  <div key={name} className="space-y-2">
                    <label htmlFor={name} className="text-sm font-medium">
                      {label} <span className="text-red-500">*</span>
                    </label>
                    <Field
                      type="number"
                      name={name}
                      id={name}
                      placeholder={placeholder}
                      className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-cyan-400"
                      onChange={handleChange}
                    />
                    {values[name] && errors[name] && (
                      <p className="text-sm text-destructive">{errors[name]}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="edad" className="text-sm font-medium">
                    Edad <span className="text-red-500">*</span>
                  </label>
                  <Field
                    type="number"
                    name="edad"
                    id="edad"
                    placeholder="Ej: 35"
                    className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-cyan-400"
                    onChange={handleChange}
                  />
                  {values.edad && errors.edad && (
                    <p className="text-sm text-destructive">{errors.edad}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="telefono" className="text-sm font-medium">
                    Teléfono <span className="text-red-500">*</span>
                  </label>
                  <Field
                    type="tel"
                    name="telefono"
                    id="telefono"
                    placeholder="11 1234 5678"
                    className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-cyan-400"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9]/g, "");
                      handleChange(e);
                    }}
                  />
                  {values.telefono && errors.telefono && (
                    <p className="text-sm text-destructive">
                      {errors.telefono}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="nombre" className="text-sm font-medium">
                  Nombre Completo <span className="text-red-500">*</span>
                </label>
                <Field
                  type="text"
                  name="nombre"
                  id="nombre"
                  placeholder="Juan Pérez"
                  className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-cyan-400"
                  onChange={handleChange}
                />
                {values.nombre && errors.nombre && (
                  <p className="text-sm text-destructive">{errors.nombre}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isCalculating}
                className={cn(
                  "inline-flex items-center justify-center gap-3 rounded-md text-base font-semibold bg-cyan-500 text-black hover:bg-cyan-400 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-cyan-400 h-12 px-6 py-3 w-full shadow-md shadow-cyan-700/30"
                )}
              >
                {isCalculating ? (
                  <>
                    <Calculator className="mr-2 h-5 w-5 animate-spin" />
                    Calculando...
                  </>
                ) : (
                  <>
                    <Calculator className="mr-2 h-5 w-5" />
                    Generar Cotización
                  </>
                )}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
