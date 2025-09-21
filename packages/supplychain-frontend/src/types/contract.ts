export interface BatchData {
  id: string;
  supplierId: string;
  materialType: string;
  quantity: number;
  testResults: string;
  timestamp: number;
  isDelivered: boolean;
}

export interface DeliveryInfo {
  batchId: string;
  recipientAddress: string;
  deliveryDate: number;
  signature: string;
}

export interface SupplierInfo {
  id: string;
  name: string;
  licenseNumber: string;
  isVerified: boolean;
}
