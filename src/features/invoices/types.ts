import type { InvoiceCurrency } from "@/config/bank-accounts";
import type { InvoiceGoodsDetail } from "@/data/goods";
import { CompanyDocument } from "@/types/database";

export interface InvoiceLineItemView {
  id: string;
  fabric: string;
  construction: string;
  width: string;
  style: string;
  color: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  unit: string;
}

export interface InvoiceDocumentFabricLineItem {
  style: string;
  color: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
}

export interface InvoiceDocumentLineItem {
  fabric: string;
  construction: string;
  width: string;
  description: string;
  fabricLineItems: InvoiceDocumentFabricLineItem[];
}

export interface InvoiceDocumentBuyer {
  name: string;
  address: string;
}

export type InvoiceDocumentNotes = InvoiceGoodsDetail[];
export type InvoiceDocumentNotesInput = Array<Partial<InvoiceGoodsDetail>>;

export interface LegacyInvoiceDocumentNotes {
  goodsDeliveryDestination?: string;
  goodsOrigin?: string;
  advisingBank?: string;
  allowance?: string;
  packing?: string;
  shipmentDate?: string;
  payment?: string;
  partialShipment?: string;
  piValidity?: string;
}

export interface InvoiceDocumentData {
  piNumber: string;
  issueDateLabel: string;
  deliveryDateLabel: string;
  currency: InvoiceCurrency;
  seller: Omit<CompanyDocument, "singletonKey" | "_id">;
  buyer: InvoiceDocumentBuyer;
  lineItems: InvoiceDocumentLineItem[];
  totalAmount: number;
  totalUnitPrice: number;
  totalQuantity: number;
  sayTotal: string;
  notes: InvoiceDocumentNotes;
  termsAndConditions: string[];
  hsoCode: string;
}
