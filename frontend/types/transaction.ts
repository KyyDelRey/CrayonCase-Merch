export interface TransactionItem {
  id: number;
  transaction_id?: number;
  product_id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  size?: string;
  subtotal: number;
  product?: {
    id?: number;
    name?: string;
    image_url?: string;
    [key: string]: unknown;
  } | null;
  is_reviewed: boolean;
  review_rating?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Transaction {
  id: number;
  invoice_number: string;
  user_id?: number;
  customer_name: string;
  customer_phone: string;
  shipping_address: string;
  shipping_method: string;
  tracking_number?: string;
  shipping_cost?: number;
  payment_method: string;
  total_product_price?: number;
  grand_total: number;
  status: string;
  notes?: string;
  items?: TransactionItem[];
  created_at: string;
  updated_at?: string;
}

export type Order = Transaction;
