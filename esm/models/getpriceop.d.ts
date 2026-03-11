import * as z from "zod";
import { DtoPriceResponse } from "./dtopriceresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetPriceRequest = {
    id: string;
};
export declare const GetPriceRequest$zodSchema: z.ZodType<GetPriceRequest>;
export type GetPriceResponse = DtoPriceResponse | ErrorsErrorResponse;
export declare const GetPriceResponse$zodSchema: z.ZodType<GetPriceResponse>;
//# sourceMappingURL=getpriceop.d.ts.map