import * as z from "zod";
import { DtoGetUsageResponse } from "./dtogetusageresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetUsageStatisticsResponse = DtoGetUsageResponse | ErrorsErrorResponse;
export declare const GetUsageStatisticsResponse$zodSchema: z.ZodType<GetUsageStatisticsResponse>;
//# sourceMappingURL=getusagestatisticsop.d.ts.map