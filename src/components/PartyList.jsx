import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Clock, CreditCard, IdCard, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PartyList({ parties, onDeleteParty }) {
  if (parties.length === 0) {
    return (
      <Card className="w-full border-slate-200 shadow-sm border-dashed">
        <div className="flex flex-col items-center justify-center p-12 text-slate-500">
          <div className="bg-slate-100 p-4 rounded-full mb-4">
            <Users className="w-8 h-8 text-slate-400" />
          </div>
          <p className="font-medium text-slate-700">Aún no hay fiestas registradas</p>
          <p className="text-sm mt-1">Ingresa los datos en el formulario para comenzar a calcular.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full shadow-sm border-slate-200 overflow-hidden animate-in fade-in duration-500">
      <CardHeader className="bg-white border-b border-slate-100 pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-800">
          Detalle de Fiestas Registradas
        </CardTitle>
        <CardDescription className="text-slate-500">
          Lista completa de todos los eventos del mes con su costo individual.
        </CardDescription>
      </CardHeader>
      <div className="bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-semibold text-slate-600">
                <div className="flex items-center gap-2"><IdCard className="w-4 h-4" /> Cédula</div>
              </TableHead>
              <TableHead className="font-semibold text-slate-600">
                <div className="flex items-center gap-2"><Users className="w-4 h-4" /> Invitados</div>
              </TableHead>
              <TableHead className="font-semibold text-slate-600">
                <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> Horas</div>
              </TableHead>
              <TableHead className="font-semibold text-slate-600">
                <div className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> Total</div>
              </TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {parties.map((party, index) => (
              <TableRow key={index} className="hover:bg-slate-50 transition-colors group">
                <TableCell className="font-medium text-slate-800">{party.cedula}</TableCell>
                <TableCell>{party.invitados}</TableCell>
                <TableCell>{party.horas} h</TableCell>
                <TableCell className="font-bold text-emerald-600">
                  ${party.costoTotal.toLocaleString()}
                </TableCell>
                <TableCell>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => onDeleteParty(index)}
                    className="h-8 w-8 text-slate-400 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
                    title="Eliminar registro"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
