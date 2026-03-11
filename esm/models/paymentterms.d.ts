import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const PaymentTerms: {
    readonly FifteenNET: "15 NET";
    readonly ThirtyNET: "30 NET";
    readonly FortyFiveNET: "45 NET";
    readonly SixtyNET: "60 NET";
    readonly SeventyFiveNET: "75 NET";
    readonly NinetyNET: "90 NET";
};
export type PaymentTerms = ClosedEnum<typeof PaymentTerms>;
export declare const PaymentTerms$zodSchema: z.ZodEnum<{
    "15 NET": "15 NET";
    "30 NET": "30 NET";
    "45 NET": "45 NET";
    "60 NET": "60 NET";
    "75 NET": "75 NET";
    "90 NET": "90 NET";
}>;
//# sourceMappingURL=paymentterms.d.ts.map