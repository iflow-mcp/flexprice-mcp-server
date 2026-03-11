import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const TaxRateStatus: {
    readonly Active: "ACTIVE";
    readonly Inactive: "INACTIVE";
};
export type TaxRateStatus = ClosedEnum<typeof TaxRateStatus>;
export declare const TaxRateStatus$zodSchema: z.ZodEnum<{
    ACTIVE: "ACTIVE";
    INACTIVE: "INACTIVE";
}>;
//# sourceMappingURL=taxratestatus.d.ts.map