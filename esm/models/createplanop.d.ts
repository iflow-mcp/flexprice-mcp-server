import * as z from "zod";
import { DtoPlanResponse } from "./dtoplanresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type CreatePlanResponse = DtoPlanResponse | ErrorsErrorResponse;
export declare const CreatePlanResponse$zodSchema: z.ZodType<CreatePlanResponse>;
//# sourceMappingURL=createplanop.d.ts.map