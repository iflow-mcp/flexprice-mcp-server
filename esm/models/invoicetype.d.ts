import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const InvoiceType: {
    readonly Subscription: "SUBSCRIPTION";
    readonly OneOff: "ONE_OFF";
    readonly Credit: "CREDIT";
};
export type InvoiceType = ClosedEnum<typeof InvoiceType>;
export declare const InvoiceType$zodSchema: z.ZodEnum<{
    SUBSCRIPTION: "SUBSCRIPTION";
    ONE_OFF: "ONE_OFF";
    CREDIT: "CREDIT";
}>;
//# sourceMappingURL=invoicetype.d.ts.map