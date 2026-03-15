import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Clock, TrendingUp, BarChart3 } from "lucide-react";

export default function CompanyInfo({ parties = [] }) {
  const totalGuests = parties.reduce((sum, p) => sum + p.invitados, 0);
  const totalHours = parties.reduce((sum, p) => sum + p.horas, 0);
  const totalRevenue = parties.reduce((sum, p) => sum + p.costoTotal, 0);

  const range1to3 = parties.filter(p => p.horas >= 1 && p.horas <= 3).length;
  const range4to6 = parties.filter(p => p.horas >= 4 && p.horas <= 6).length;
  const rangeOver6 = parties.filter(p => p.horas > 6).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Invitados</CardTitle>
            <Users className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">{totalGuests}</div>
            <p className="text-xs text-slate-500 mt-1">Acumulado del mes</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Horas Totales</CardTitle>
            <Clock className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">{totalHours} h</div>
            <p className="text-xs text-slate-500 mt-1">Servicio prestado</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Monto Total Recaudado</CardTitle>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">Ingresos brutos</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            <CardTitle className="text-slate-800">Métricas por Rango de Horas</CardTitle>
          </div>
          <CardDescription>Desglose de la cantidad de eventos según su duración.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex flex-col items-center">
              <span className="text-sm text-slate-500 font-medium">1 a 3 horas</span>
              <span className="text-xl font-bold text-slate-800 mt-1">{range1to3}</span>
              <span className="text-xs text-slate-400">fiestas</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex flex-col items-center">
              <span className="text-sm text-slate-500 font-medium">4 a 6 horas</span>
              <span className="text-xl font-bold text-slate-800 mt-1">{range4to6}</span>
              <span className="text-xs text-slate-400">fiestas</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex flex-col items-center">
              <span className="text-sm text-slate-500 font-medium">Más de 6 horas</span>
              <span className="text-xl font-bold text-slate-800 mt-1">{rangeOver6}</span>
              <span className="text-xs text-slate-400">fiestas</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
