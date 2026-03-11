import * as z from "zod";
import { DtoPriceResponse } from "./dtopriceresponse.js";
import { PaginationResponse } from "./paginationresponse.js";
export type DtoListPricesResponse = {
    items?: Array<DtoPriceResponse> | undefined;
    pagination?: PaginationResponse | undefined;
};
export declare const DtoListPricesResponse$zodSchema: z.ZodType<DtoListPricesResponse>;
//# sourceMappingURL=dtolistpricesresponse.d.ts.map