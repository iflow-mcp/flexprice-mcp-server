import * as z from "zod";
import { DtoCreatePriceTier } from "./dtocreatepricetier.js";
export type DtoPriceUnitConfig = {
    amount?: string | undefined;
    price_unit: string;
    price_unit_tiers?: Array<DtoCreatePriceTier> | undefined;
};
export declare const DtoPriceUnitConfig$zodSchema: z.ZodType<DtoPriceUnitConfig>;
//# sourceMappingURL=dtopriceunitconfig.d.ts.map