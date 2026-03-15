import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UsersRound } from "lucide-react";

const rates = [
  { invitados: "1 a 100", precio: "$8,000" },
  { invitados: "101 a 500", precio: "$6,000" },
  { invitados: "Más de 500", precio: "$4,000" },
];

export default function PayTable() {
  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm bg-white">
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center gap-2">
        <UsersRound className="w-4 h-4 text-indigo-500" />
        <h4 className="font-semibold text-slate-700 text-sm">Costo por Invitado</h4>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="bg-white hover:bg-white">
            <TableHead className="w-[140px] text-xs font-semibold uppercase tracking-wider text-slate-500">Cantidad</TableHead>
            <TableHead className="text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Precio (c/u)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rates.map((rate, idx) => (
            <TableRow key={idx} className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-700">{rate.invitados}</TableCell>
              <TableCell className="text-right font-medium text-slate-600">{rate.precio}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
