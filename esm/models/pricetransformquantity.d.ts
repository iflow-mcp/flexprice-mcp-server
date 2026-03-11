import * as z from "zod";
import { RoundType } from "./roundtype.js";
export type PriceTransformQuantity = {
    divide_by?: number | undefined;
    round?: RoundType | undefined;
};
export declare const PriceTransformQuantity$zodSchema: z.ZodType<PriceTransformQuantity>;
//# sourceMappingURL=pricetransformquantity.d.ts.map