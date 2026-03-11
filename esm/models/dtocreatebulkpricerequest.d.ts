import * as z from "zod";
import { DtoCreatePriceRequest } from "./dtocreatepricerequest.js";
export type DtoCreateBulkPriceRequest = {
    items: Array<DtoCreatePriceRequest>;
};
export declare const DtoCreateBulkPriceRequest$zodSchema: z.ZodType<DtoCreateBulkPriceRequest>;
//# sourceMappingURL=dtocreatebulkpricerequest.d.ts.map