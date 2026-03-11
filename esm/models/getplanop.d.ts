import * as z from "zod";
import { DtoPlanResponse } from "./dtoplanresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetPlanRequest = {
    id: string;
};
export declare const GetPlanRequest$zodSchema: z.ZodType<GetPlanRequest>;
export type GetPlanResponse = DtoPlanResponse | ErrorsErrorResponse;
export declare const GetPlanResponse$zodSchema: z.ZodType<GetPlanResponse>;
//# sourceMappingURL=getplanop.d.ts.map