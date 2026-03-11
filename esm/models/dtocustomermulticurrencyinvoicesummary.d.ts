import * as z from "zod";
import { DtoCustomerInvoiceSummary } from "./dtocustomerinvoicesummary.js";
export type DtoCustomerMultiCurrencyInvoiceSummary = {
    customer_id?: string | undefined;
    default_currency?: string | undefined;
    summaries?: Array<DtoCustomerInvoiceSummary> | undefined;
};
export declare const DtoCustomerMultiCurrencyInvoiceSummary$zodSchema: z.ZodType<DtoCustomerMultiCurrencyInvoiceSummary>;
//# sourceMappingURL=dtocustomermulticurrencyinvoicesummary.d.ts.map