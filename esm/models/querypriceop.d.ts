import * as z from "zod";
import { DtoListPricesResponse } from "./dtolistpricesresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type QueryPriceResponse = DtoListPricesResponse | ErrorsErrorResponse;
export declare const QueryPriceResponse$zodSchema: z.ZodType<QueryPriceResponse>;
//# sourceMappingURL=querypriceop.d.ts.map