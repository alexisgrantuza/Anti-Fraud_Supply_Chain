export interface Database {
  public: {
    Tables: {
      batches: {
        Row: {
          id: string;
          supplier_id: string;
          material_type: string;
          quantity: number;
          test_results: string;
          created_at: string;
          blockchain_tx: string;
        };
      };
      suppliers: {
        Row: {
          id: string;
          name: string;
          license_number: string;
          wallet_address: string;
          is_verified: boolean;
        };
      };
      deliveries: {
        Row: {
          id: string;
          batch_id: string;
          recipient_address: string;
          delivery_date: string;
          signature_hash: string;
        };
      };
    };
  };
}
