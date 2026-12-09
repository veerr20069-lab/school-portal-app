"use client";

import { usePortal } from "../../context/PortalContext";

export function FeePortal() {
  const { fees } = usePortal();

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">My Fees</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="p-2">Fee</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {fees.map(f => (
            <tr key={f.id} className="border-b">
              <td className="p-2">{f.category}</td>
              <td className="p-2">${f.amount}</td>
              <td className="p-2 font-medium text-blue-600">{f.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
