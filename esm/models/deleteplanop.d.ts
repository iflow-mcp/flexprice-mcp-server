import * as z from "zod";
import { DtoSuccessResponse } from "./dtosuccessresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type DeletePlanRequest = {
    id: string;
};
export declare const DeletePlanRequest$zodSchema: z.ZodType<DeletePlanRequest>;
export type DeletePlanResponse = DtoSuccessResponse | ErrorsErrorResponse;
export declare const DeletePlanResponse$zodSchema: z.ZodType<DeletePlanResponse>;
//# sourceMappingURL=deleteplanop.d.ts.map