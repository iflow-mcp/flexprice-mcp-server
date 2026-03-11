import * as z from "zod";
import { RoundType } from "./roundtype.js";
export type PriceJSONBTransformQuantity = {
    divide_by?: number | undefined;
    round?: RoundType | undefined;
};
export declare const PriceJSONBTransformQuantity$zodSchema: z.ZodType<PriceJSONBTransformQuantity>;
//# sourceMappingURL=pricejsonbtransformquantity.d.ts.map