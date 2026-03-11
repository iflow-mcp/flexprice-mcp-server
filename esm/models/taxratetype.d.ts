import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const TaxRateType: {
    readonly Percentage: "percentage";
    readonly Fixed: "fixed";
};
export type TaxRateType = ClosedEnum<typeof TaxRateType>;
export declare const TaxRateType$zodSchema: z.ZodEnum<{
    fixed: "fixed";
    percentage: "percentage";
}>;
//# sourceMappingURL=taxratetype.d.ts.map