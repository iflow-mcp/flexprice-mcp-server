import * as z from "zod";
export type GetInvoicePdfRequest = {
    id: string;
    url?: boolean | undefined;
};
export declare const GetInvoicePdfRequest$zodSchema: z.ZodType<GetInvoicePdfRequest>;
export type GetInvoicePdfResponse = Uint8Array | string | Uint8Array | string;
export declare const GetInvoicePdfResponse$zodSchema: z.ZodType<GetInvoicePdfResponse>;
//# sourceMappingURL=getinvoicepdfop.d.ts.map