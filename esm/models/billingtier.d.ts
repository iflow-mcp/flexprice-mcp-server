import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const BillingTier: {
    readonly Volume: "VOLUME";
    readonly Slab: "SLAB";
};
export type BillingTier = ClosedEnum<typeof BillingTier>;
export declare const BillingTier$zodSchema: z.ZodEnum<{
    VOLUME: "VOLUME";
    SLAB: "SLAB";
}>;
//# sourceMappingURL=billingtier.d.ts.map