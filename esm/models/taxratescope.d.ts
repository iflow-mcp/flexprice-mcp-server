import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const TaxRateScope: {
    readonly Internal: "INTERNAL";
    readonly External: "EXTERNAL";
    readonly Onetime: "ONETIME";
};
export type TaxRateScope = ClosedEnum<typeof TaxRateScope>;
export declare const TaxRateScope$zodSchema: z.ZodEnum<{
    ONETIME: "ONETIME";
    INTERNAL: "INTERNAL";
    EXTERNAL: "EXTERNAL";
}>;
//# sourceMappingURL=taxratescope.d.ts.map