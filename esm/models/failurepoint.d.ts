import * as z from "zod";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
import { FailurePointType } from "./failurepointtype.js";
export type FailurePoint = {
    error?: ErrorsErrorResponse | undefined;
    failure_point_type?: FailurePointType | undefined;
};
export declare const FailurePoint$zodSchema: z.ZodType<FailurePoint>;
//# sourceMappingURL=failurepoint.d.ts.map