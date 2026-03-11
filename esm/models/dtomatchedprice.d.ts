import * as z from "zod";
import { PricePrice } from "./priceprice.js";
export type DtoMatchedPrice = {
    meter_id?: string | undefined;
    price?: PricePrice | undefined;
    price_id?: string | undefined;
    status?: string | undefined;
};
export declare const DtoMatchedPrice$zodSchema: z.ZodType<DtoMatchedPrice>;
//# sourceMappingURL=dtomatchedprice.d.ts.map