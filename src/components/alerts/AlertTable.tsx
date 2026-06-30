import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import AlertRow from "./AlertRow";
import type { Alert } from "@/types";

export default function AlertTable({ alerts }: { alerts: Alert[] }) {
  return (
    <div className="rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-gray-100 hover:bg-transparent bg-gray-50">
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold w-28">Severity</TableHead>
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Title</TableHead>
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Host</TableHead>
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold w-24">Source</TableHead>
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold w-28">Bucket</TableHead>
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold w-28">Status</TableHead>
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold w-24">First Seen</TableHead>
            <TableHead className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold w-28">Assigned To</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {alerts.length === 0 ? (
            <TableRow className="border-gray-100">
              <td colSpan={8} className="py-12 text-center text-sm text-gray-400">
                No alerts match the current filters.
              </td>
            </TableRow>
          ) : (
            alerts.map((alert) => <AlertRow key={alert.id} alert={alert} />)
          )}
        </TableBody>
      </Table>
    </div>
  );
}
