import * as z from "zod";
import { DtoListPlansResponse } from "./dtolistplansresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type QueryPlanResponse = DtoListPlansResponse | ErrorsErrorResponse;
export declare const QueryPlanResponse$zodSchema: z.ZodType<QueryPlanResponse>;
//# sourceMappingURL=queryplanop.d.ts.map