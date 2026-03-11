import * as z from "zod";
import { DtoPriceResponse } from "./dtopriceresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetPriceByLookupKeyRequest = {
    lookup_key: string;
};
export declare const GetPriceByLookupKeyRequest$zodSchema: z.ZodType<GetPriceByLookupKeyRequest>;
export type GetPriceByLookupKeyResponse = DtoPriceResponse | ErrorsErrorResponse;
export declare const GetPriceByLookupKeyResponse$zodSchema: z.ZodType<GetPriceByLookupKeyResponse>;
//# sourceMappingURL=getpricebylookupkeyop.d.ts.map