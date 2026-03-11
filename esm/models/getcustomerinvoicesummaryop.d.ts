import * as z from "zod";
import { DtoCustomerMultiCurrencyInvoiceSummary } from "./dtocustomermulticurrencyinvoicesummary.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetCustomerInvoiceSummaryRequest = {
    id: string;
};
export declare const GetCustomerInvoiceSummaryRequest$zodSchema: z.ZodType<GetCustomerInvoiceSummaryRequest>;
export type GetCustomerInvoiceSummaryResponse = DtoCustomerMultiCurrencyInvoiceSummary | ErrorsErrorResponse;
export declare const GetCustomerInvoiceSummaryResponse$zodSchema: z.ZodType<GetCustomerInvoiceSummaryResponse>;
//# sourceMappingURL=getcustomerinvoicesummaryop.d.ts.map