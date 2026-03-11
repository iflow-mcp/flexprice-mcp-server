import * as z from "zod";
import { DtoDeletePriceRequest } from "./dtodeletepricerequest.js";
import { DtoSuccessResponse } from "./dtosuccessresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type DeletePriceRequest = {
    id: string;
    body: DtoDeletePriceRequest;
};
export declare const DeletePriceRequest$zodSchema: z.ZodType<DeletePriceRequest>;
export type DeletePriceResponse = DtoSuccessResponse | ErrorsErrorResponse;
export declare const DeletePriceResponse$zodSchema: z.ZodType<DeletePriceResponse>;
//# sourceMappingURL=deletepriceop.d.ts.map