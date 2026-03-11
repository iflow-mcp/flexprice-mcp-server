import * as z from "zod";
export type DtoUpdateInvoiceRequest = {
    due_date?: string | undefined;
    invoice_pdf_url?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
};
export declare const DtoUpdateInvoiceRequest$zodSchema: z.ZodType<DtoUpdateInvoiceRequest>;
//# sourceMappingURL=dtoupdateinvoicerequest.d.ts.map