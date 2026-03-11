import * as z from "zod";
import { DtoPriceResponse } from "./dtopriceresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type CreatePriceResponse = DtoPriceResponse | ErrorsErrorResponse;
export declare const CreatePriceResponse$zodSchema: z.ZodType<CreatePriceResponse>;
//# sourceMappingURL=createpriceop.d.ts.map