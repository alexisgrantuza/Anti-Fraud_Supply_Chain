import React, { useMemo, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiService } from "../services/api";
import { useAuth } from "../hooks/useAuth";

const inputCls =
  "mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-orange-500 focus:ring-orange-500";
const labelCls = "block text-sm font-medium text-gray-700";
const sectionCls = "space-y-2";

export default function SupplierBatchCreate() {
  const { user } = useAuth();
  const defaultSupplierId = user?.supplier?.id || "";
  const [supplierId, setSupplierId] = useState<string>(defaultSupplierId);
  const [batchNumber, setBatchNumber] = useState("");
  const [productionDate, setProductionDate] = useState("");
  const [materialSpec, setMaterialSpec] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [quantity, setQuantity] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const canSubmit = useMemo(() => {
    return (
      supplierId &&
      batchNumber &&
      productionDate &&
      materialSpec &&
      materialType &&
      quantity > 0
    );
  }, [supplierId, batchNumber, productionDate, materialSpec, materialType, quantity]);

  const mutation = useMutation({
    mutationFn: async () => {
      const form = new FormData();
      form.append("supplierId", supplierId);
      form.append("batchNumber", batchNumber);
      form.append("productionDate", new Date(productionDate).toISOString());
      form.append("materialSpec", materialSpec);
      form.append("materialType", materialType);
      form.append("quantity", String(quantity));

      const files = fileRef.current?.files;
      if (files && files.length) {
        Array.from(files).forEach((f) => form.append("certificates", f));
      }

      return apiService.createBatch(form);
    },
    onError: (e: any) => {
      const msg = e?.response?.data?.error || e?.message || "Failed to create batch";
      setError(msg);
    },
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!canSubmit) {
      setError("Please fill all required fields.");
      return;
    }
    await mutation.mutateAsync();
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="mx-auto max-w-3xl bg-white shadow rounded-lg p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-gray-900">Create Material Batch</h1>

        {error && (
          <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 border border-red-200">{error}</div>
        )}

        {!mutation.isSuccess && (
          <form onSubmit={onSubmit} className="space-y-6">
            <div className={sectionCls}>
              <label className={labelCls}>Supplier ID</label>
              <input
                className={inputCls}
                value={supplierId}
                onChange={(e) => setSupplierId(e.target.value)}
                placeholder="supplier_cuid"
              />
              <p className="text-xs text-gray-500">Prefilled from your profile when available.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={sectionCls}>
                <label className={labelCls}>Batch Number</label>
                <input
                  className={inputCls}
                  value={batchNumber}
                  onChange={(e) => setBatchNumber(e.target.value)}
                  placeholder="BATCH-001"
                />
              </div>

              <div className={sectionCls}>
                <label className={labelCls}>Production Date</label>
                <input
                  type="date"
                  className={inputCls}
                  value={productionDate}
                  onChange={(e) => setProductionDate(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={sectionCls}>
                <label className={labelCls}>Material Spec</label>
                <input
                  className={inputCls}
                  value={materialSpec}
                  onChange={(e) => setMaterialSpec(e.target.value)}
                  placeholder="CEM Type 1"
                />
              </div>

              <div className={sectionCls}>
                <label className={labelCls}>Material Type</label>
                <input
                  className={inputCls}
                  value={materialType}
                  onChange={(e) => setMaterialType(e.target.value)}
                  placeholder="CEMENT / STEEL / AGGREGATES"
                />
              </div>
            </div>

            <div className={sectionCls}>
              <label className={labelCls}>Quantity</label>
              <input
                type="number"
                className={inputCls}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="1000"
                min={1}
              />
            </div>

            <div className={sectionCls}>
              <label className={labelCls}>Certificates (PDF / Images, up to 5)</label>
              <input ref={fileRef} type="file" className={inputCls} multiple accept="application/pdf,image/*" />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={mutation.isPending || !canSubmit}
                className="inline-flex items-center rounded-md bg-orange-600 px-4 py-2 text-white disabled:opacity-50"
              >
                {mutation.isPending ? "Submitting..." : "Create Batch"}
              </button>
            </div>
          </form>
        )}

        {mutation.isSuccess && (
          <div className="space-y-4">
            <div className="rounded-md bg-green-50 p-4 text-sm text-green-700 border border-green-200">
              Batch successfully created on-chain and saved.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1 text-sm">
                <div><span className="font-medium">DB ID:</span> {mutation.data.id}</div>
                <div><span className="font-medium">On-chain Batch ID:</span> {mutation.data.onChainBatchId}</div>
                <div className="break-all"><span className="font-medium">Tx Hash:</span> {mutation.data.blockchainTx}</div>
                <div className="break-all"><span className="font-medium">Batch Hash:</span> {mutation.data.batchHash}</div>
                {mutation.data.verifyUrl && (
                  <div className="break-all"><span className="font-medium">Verify URL:</span> {mutation.data.verifyUrl}</div>
                )}
              </div>
              <div className="flex items-center justify-center">
                {mutation.data.qrCode && (
                  <img src={mutation.data.qrCode} alt="QR" className="w-48 h-48 border rounded" />
                )}
              </div>
            </div>
            <div>
              <button
                className="inline-flex items-center rounded-md border px-4 py-2"
                onClick={() => window.location.reload()}
              >
                Create Another Batch
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
