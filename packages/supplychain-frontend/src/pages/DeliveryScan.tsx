import { useState } from "react";
import { apiService } from "../services/api";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

export default function DeliveryScan(): JSX.Element {
  const [onChainBatchId, setOnChainBatchId] = useState<string>("");
  const [recipientName, setRecipientName] = useState<string>("");
  const [recipientAddress, setRecipientAddress] = useState<string>("");
  const [evidenceJson, setEvidenceJson] = useState<string>(`
{
  "timestamp": "",
  "location": { "lat": 0, "lng": 0 },
  "note": ""
}
`);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | {
    success: boolean;
    txHash: string;
    deliveryHash: string;
    delivery: any;
    batch: any;
  }>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const idNum = Number(onChainBatchId);
    if (!Number.isFinite(idNum)) {
      setError("Invalid on-chain batch ID");
      return;
    }

    let evidence: any = undefined;
    if (evidenceJson.trim()) {
      try {
        evidence = JSON.parse(evidenceJson);
      } catch (err) {
        setError("Evidence must be valid JSON");
        return;
      }
    }

    try {
      setLoading(true);
      const res = await apiService.confirmDelivery(idNum, {
        recipientName,
        recipientAddress,
        evidence,
      });
      setResult(res);
    } catch (err: any) {
      setError(err?.response?.data?.error || err?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Delivery Confirmation</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">On-chain Batch ID</label>
              <Input
                placeholder="e.g. 42"
                value={onChainBatchId}
                onChange={(e) => setOnChainBatchId(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Recipient Name</label>
              <Input
                placeholder="Jane Doe"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Recipient Address</label>
              <Input
                placeholder="0x..."
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Evidence JSON (optional)</label>
              <textarea
                className="w-full border rounded p-2 font-mono text-sm"
                rows={6}
                value={evidenceJson}
                onChange={(e) => setEvidenceJson(e.target.value)}
              />
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Confirm Delivery"}
            </Button>
          </form>

          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-700 rounded border border-red-200">
              {error}
            </div>
          )}

          {result && (
            <div className="mt-4 p-3 bg-green-50 text-green-700 rounded border border-green-200">
              <div><strong>Transaction:</strong> {result.txHash}</div>
              <div><strong>Delivery Hash:</strong> {result.deliveryHash}</div>
              <div className="mt-2">
                <strong>Status:</strong> {result.batch?.status}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
