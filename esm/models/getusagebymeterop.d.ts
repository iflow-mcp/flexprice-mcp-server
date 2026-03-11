import * as z from "zod";
import { DtoGetUsageResponse } from "./dtogetusageresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetUsageByMeterResponse = DtoGetUsageResponse | ErrorsErrorResponse;
export declare const GetUsageByMeterResponse$zodSchema: z.ZodType<GetUsageByMeterResponse>;
//# sourceMappingURL=getusagebymeterop.d.ts.map