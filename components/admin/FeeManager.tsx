// components/admin/FeeManager.tsx - Professional Fee Management with DataTable
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { FeeItem } from "../../types/portal";
import { DataTable } from "../shared/DataTable";

export function FeeManager() {
  const { fees, addFee, updateFee, deleteFee } = usePortal();
  const [showForm, setShowForm] = useState(false);
  const [editingFee, setEditingFee] = useState<FeeItem | null>(null);
  const [formData, setFormData] = useState({
    category: "",
    amount: 0,
    dueDate: "",
    frequency: "Annual",
    status: "Pending" as "Paid" | "Pending" | "Overdue",
  });

  const resetForm = () => {
    setFormData({ category: "", amount: 0, dueDate: "", frequency: "Annual", status: "Pending" });
    setEditingFee(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || formData.amount <= 0) return;

    const feeData: FeeItem = {
      id: editingFee?.id || Date.now().toString(),
      ...formData,
    };

    if (editingFee) {
      updateFee(editingFee.id, feeData);
    } else {
      addFee(feeData);
    }
    resetForm();
  };

  const handleEdit = (fee: FeeItem) => {
    setEditingFee(fee);
    setFormData(fee);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this fee category?")) {
      deleteFee(id);
    }
  };

  const columns = [
    { key: "category", header: "Category" },
    { key: "amount", header: "Amount", render: (row: FeeItem) => `$${row.amount.toLocaleString()}` },
    { key: "dueDate", header: "Due Date" },
    { key: "frequency", header: "Frequency" },
    { key: "status", header: "Status", render: (row: FeeItem) => (
      <span className={`px-2 py-1 text-xs rounded-full font-medium ${
        row.status === 'Paid' ? 'bg-green-100 text-green-700' :
        row.status === 'Overdue' ? 'bg-red-100 text-red-700' :
        'bg-yellow-100 text-yellow-700'
      }`}>
        {row.status}
      </span>
    )},
    {
      key: "actions",
      header: "Actions",
      render: (row: FeeItem) => (
        <div className="flex gap-2">
          <button onClick={(e) => { e.stopPropagation(); handleEdit(row); }} className="text-blue-600 hover:underline text-sm">Edit</button>
          <button onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }} className="text-red-600 hover:underline text-sm">Delete</button>
        </div>
      )
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Fee Structure Management</h2>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Fee Category
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <h3 className="font-medium">{editingFee ? "Edit Fee" : "Add New Fee Category"}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Category Name (e.g., Tuition Fee, Transport)"
              className="p-2 border border-slate-300 rounded-lg"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Amount"
              className="p-2 border border-slate-300 rounded-lg"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
              required
              min="0"
            />
            <input
              type="date"
              className="p-2 border border-slate-300 rounded-lg"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            />
            <select
              className="p-2 border border-slate-300 rounded-lg"
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
            >
              <option value="Annual">Annual</option>
              <option value="Term 1">Term 1</option>
              <option value="Term 2">Term 2</option>
              <option value="Monthly">Monthly</option>
            </select>
            <select
              className="p-2 border border-slate-300 rounded-lg"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={resetForm} className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              {editingFee ? "Update" : "Add"}
            </button>
          </div>
        </form>
      )}

      <DataTable
        data={fees}
        columns={columns}
        searchKey="category"
        pageSize={20}
        emptyMessage="No fee categories defined yet. Click 'Add Fee Category' to get started."
      />
    </div>
  );
}
