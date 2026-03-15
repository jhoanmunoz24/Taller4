import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PlusCircle, RefreshCw, AlertCircle, CheckCircle2, Calculator } from "lucide-react";

export const CustomerInfo = ({ onAddParty }) => {
  const [formData, setFormData] = useState({
    cedula: "",
    invitados: "",
    horas: ""
  });

  const [errors, setErrors] = useState({});
  const [livePreview, setLivePreview] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const calculateCost = (invitados, horas) => {
    if (!invitados || !horas || invitados <= 0 || horas <= 0) return 0;
    
    let costPerGuest = 0;
    if (invitados >= 1 && invitados <= 100) {
      costPerGuest = 8000;
    } else if (invitados >= 101 && invitados <= 500) {
      costPerGuest = 6000;
    } else if (invitados > 500) {
      costPerGuest = 4000;
    }

    let costByHours = 0;
    if (horas >= 1 && horas <= 3) {
      costByHours = 100000;
    } else if (horas >= 4 && horas <= 6) {
      costByHours = 200000;
    } else if (horas > 6) {
      costByHours = 300000;
    }

    return (invitados * costPerGuest) + costByHours;
  };

  useEffect(() => {
    const cost = calculateCost(parseInt(formData.invitados), parseInt(formData.horas));
    setLivePreview(cost);
  }, [formData.invitados, formData.horas]);

  const validate = () => {
    const newErrors = {};
    if (!formData.cedula) newErrors.cedula = "La cédula es obligatoria.";
    else if (formData.cedula.length < 5) newErrors.cedula = "Cédula inválida (mínimo 5 dígitos).";

    const inv = parseInt(formData.invitados);
    if (!formData.invitados) newErrors.invitados = "Indique la cantidad de invitados.";
    else if (isNaN(inv) || inv <= 0) newErrors.invitados = "Debe ser al menos 1 invitado.";

    const hrs = parseInt(formData.horas);
    if (!formData.horas) newErrors.horas = "Indique la duración del evento.";
    else if (isNaN(hrs) || hrs <= 0) newErrors.horas = "Mínimo 1 hora de evento.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const totalCost = calculateCost(parseInt(formData.invitados), parseInt(formData.horas));

    onAddParty({
      cedula: formData.cedula,
      invitados: parseInt(formData.invitados),
      horas: parseInt(formData.horas),
      costoTotal: totalCost
    });

    setIsSuccess(true);
    setFormData({ cedula: "", invitados: "", horas: "" });
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const handleReset = () => {
    setFormData({ cedula: "", invitados: "", horas: "" });
    setErrors({});
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 relative overflow-hidden">
      {isSuccess && (
        <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 animate-in fade-in slide-in-from-left duration-500" />
      )}
      
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Registrar Fiesta</h2>
            <p className="text-slate-500 text-sm mt-1">
              Complete los campos para generar el presupuesto.
            </p>
          </div>
          {isSuccess && (
            <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 animate-in zoom-in duration-300">
              <CheckCircle2 className="w-4 h-4" />
              ¡Registrado!
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <FieldGroup className="space-y-5">
          <Field>
            <div className="flex justify-between items-center mb-1.5">
              <FieldLabel htmlFor="cedula" className="font-semibold text-slate-700">Cédula del Contratante</FieldLabel>
              {errors.cedula && <span className="text-[11px] text-red-500 font-medium flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.cedula}</span>}
            </div>
            <Input 
              id="cedula" 
              name="cedula"
              type="text" 
              inputMode="numeric"
              placeholder="Ej. 1090123456" 
              value={formData.cedula}
              onChange={handleChange}
              className={`bg-slate-50 transition-all ${errors.cedula ? 'border-red-300 focus:ring-red-100 focus:border-red-400' : 'focus:bg-white'}`}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field>
              <div className="flex justify-between items-center mb-1.5">
                <FieldLabel className="font-semibold text-slate-700">Invitados</FieldLabel>
                {errors.invitados && <span className="text-[11px] text-red-500 font-medium flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Error</span>}
              </div>
              <Input 
                id="invitados" 
                name="invitados"
                placeholder="0" 
                type="number" 
                min="0"
                value={formData.invitados}
                onChange={handleChange}
                className={`bg-slate-50 transition-all ${errors.invitados ? 'border-red-300' : 'focus:bg-white'}`}
              />
              {errors.invitados && <p className="text-[10px] text-red-400 mt-1">{errors.invitados}</p>}
            </Field>

            <Field>
              <div className="flex justify-between items-center mb-1.5">
                <FieldLabel className="font-semibold text-slate-700">Horas</FieldLabel>
                {errors.horas && <span className="text-[11px] text-red-500 font-medium flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Error</span>}
              </div>
              <Input 
                id="horas" 
                name="horas"
                placeholder="0" 
                type="number" 
                min="0"
                value={formData.horas}
                onChange={handleChange}
                className={`bg-slate-50 transition-all ${errors.horas ? 'border-red-300' : 'focus:bg-white'}`}
              />
              {errors.horas && <p className="text-[10px] text-red-400 mt-1">{errors.horas}</p>}
            </Field>
          </div>
          
          {/* Live Preview Card */}
          <div className={`p-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${livePreview > 0 ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${livePreview > 0 ? 'bg-indigo-600 text-white' : 'bg-slate-300 text-slate-500'}`}>
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">Vista Previa</p>
                <p className={`text-xl font-black ${livePreview > 0 ? 'text-indigo-700' : 'text-slate-400'}`}>
                  ${livePreview.toLocaleString()}
                </p>
              </div>
            </div>
            {livePreview > 0 && (
              <span className="text-[10px] bg-white/50 px-2 py-1 rounded text-indigo-600 border border-indigo-100 font-medium">
                Cálculo Instantáneo
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button 
               type="button" 
               variant="outline" 
               className="w-full sm:w-1/3 text-slate-500 hover:text-slate-700 border-slate-200" 
               onClick={handleReset}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Limpiar
            </Button>
            <Button 
               type="submit" 
               className="w-full sm:w-2/3 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-indigo-100 transition-all active:scale-95"
            >
              <PlusCircle className="w-5 h-5 mr-2" />
              Confirmar Reserva
            </Button>
          </div>
        </FieldGroup>
      </form>
    </div>
  );
};
