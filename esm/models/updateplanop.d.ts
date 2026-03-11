import * as z from "zod";
import { DtoPlanResponse } from "./dtoplanresponse.js";
import { DtoUpdatePlanRequest } from "./dtoupdateplanrequest.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type UpdatePlanRequest = {
    id: string;
    body: DtoUpdatePlanRequest;
};
export declare const UpdatePlanRequest$zodSchema: z.ZodType<UpdatePlanRequest>;
export type UpdatePlanResponse = DtoPlanResponse | ErrorsErrorResponse;
export declare const UpdatePlanResponse$zodSchema: z.ZodType<UpdatePlanResponse>;
//# sourceMappingURL=updateplanop.d.ts.map