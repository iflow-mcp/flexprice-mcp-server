import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const PriceType: {
    readonly Usage: "USAGE";
    readonly Fixed: "FIXED";
};
export type PriceType = ClosedEnum<typeof PriceType>;
export declare const PriceType$zodSchema: z.ZodEnum<{
    USAGE: "USAGE";
    FIXED: "FIXED";
}>;
//# sourceMappingURL=pricetype.d.ts.map