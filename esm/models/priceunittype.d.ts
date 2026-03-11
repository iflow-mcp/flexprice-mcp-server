import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const PriceUnitType: {
    readonly Fiat: "FIAT";
    readonly Custom: "CUSTOM";
};
export type PriceUnitType = ClosedEnum<typeof PriceUnitType>;
export declare const PriceUnitType$zodSchema: z.ZodEnum<{
    FIAT: "FIAT";
    CUSTOM: "CUSTOM";
}>;
//# sourceMappingURL=priceunittype.d.ts.map