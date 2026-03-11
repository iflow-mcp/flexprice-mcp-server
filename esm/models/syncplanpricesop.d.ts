import * as z from "zod";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
import { ModelsTemporalWorkflowResult } from "./modelstemporalworkflowresult.js";
export type SyncPlanPricesRequest = {
    id: string;
};
export declare const SyncPlanPricesRequest$zodSchema: z.ZodType<SyncPlanPricesRequest>;
export type SyncPlanPricesResponse = ModelsTemporalWorkflowResult | ErrorsErrorResponse;
export declare const SyncPlanPricesResponse$zodSchema: z.ZodType<SyncPlanPricesResponse>;
//# sourceMappingURL=syncplanpricesop.d.ts.map