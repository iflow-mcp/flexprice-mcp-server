import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const InvoiceStatus: {
    readonly Draft: "DRAFT";
    readonly Finalized: "FINALIZED";
    readonly Voided: "VOIDED";
};
export type InvoiceStatus = ClosedEnum<typeof InvoiceStatus>;
export declare const InvoiceStatus$zodSchema: z.ZodEnum<{
    DRAFT: "DRAFT";
    FINALIZED: "FINALIZED";
    VOIDED: "VOIDED";
}>;
//# sourceMappingURL=invoicestatus.d.ts.map