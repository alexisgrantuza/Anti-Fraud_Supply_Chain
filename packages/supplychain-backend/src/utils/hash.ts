import crypto from "crypto";

export function sha256Hex(input: Buffer | string): string {
  const hash = crypto.createHash("sha256");
  hash.update(input);
  return hash.digest("hex");
}

// Stable stringify for hashing (keys sorted)
export function stableStringify(obj: unknown): string {
  return JSON.stringify(sortObject(obj));
}

function sortObject(value: any): any {
  if (Array.isArray(value)) return value.map(sortObject);
  if (value && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .reduce((acc: any, key) => {
        acc[key] = sortObject(value[key]);
        return acc;
      }, {} as any);
  }
  return value;
}
