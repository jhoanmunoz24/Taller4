import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Hourglass } from "lucide-react";

const hourRates = [
  { tiempo: "1 a 3", precio: "$100,000" },
  { tiempo: "4 a 6", precio: "$200,000" },
  { tiempo: "Más de 6", precio: "$300,000" },
];

export default function Aditional() {
  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm bg-white">
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center gap-2">
        <Hourglass className="w-4 h-4 text-emerald-500" />
        <h4 className="font-semibold text-slate-700 text-sm">Costo por Duración</h4>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="bg-white hover:bg-white">
            <TableHead className="w-[140px] text-xs font-semibold uppercase tracking-wider text-slate-500">Horas</TableHead>
            <TableHead className="text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Costo Base</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {hourRates.map((rate, idx) => (
            <TableRow key={idx} className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-700">{rate.tiempo} h</TableCell>
              <TableCell className="text-right font-medium text-slate-600">{rate.precio}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
