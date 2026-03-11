import * as z from "zod";
import { DtoPriceResponse } from "./dtopriceresponse.js";
import { DtoUpdatePriceRequest } from "./dtoupdatepricerequest.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type UpdatePriceRequest = {
    id: string;
    body: DtoUpdatePriceRequest;
};
export declare const UpdatePriceRequest$zodSchema: z.ZodType<UpdatePriceRequest>;
export type UpdatePriceResponse = DtoPriceResponse | ErrorsErrorResponse;
export declare const UpdatePriceResponse$zodSchema: z.ZodType<UpdatePriceResponse>;
//# sourceMappingURL=updatepriceop.d.ts.map