import * as z from "zod";
export type DtoCustomerInvoiceSummary = {
    currency?: string | undefined;
    customer_id?: string | undefined;
    overdue_invoice_count?: number | undefined;
    total_invoice_count?: number | undefined;
    total_overdue_amount?: string | undefined;
    total_revenue_amount?: string | undefined;
    total_unpaid_amount?: string | undefined;
    unpaid_fixed_charges?: string | undefined;
    unpaid_invoice_count?: number | undefined;
    unpaid_usage_charges?: string | undefined;
};
export declare const DtoCustomerInvoiceSummary$zodSchema: z.ZodType<DtoCustomerInvoiceSummary>;
//# sourceMappingURL=dtocustomerinvoicesummary.d.ts.map