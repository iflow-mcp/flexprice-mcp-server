import * as z from "zod";
import { DebugTrackerStatus } from "./debugtrackerstatus.js";
import { DtoMatchedMeter } from "./dtomatchedmeter.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type DtoMeterMatchingResult = {
    error?: ErrorsErrorResponse | undefined;
    matched_meters?: Array<DtoMatchedMeter> | undefined;
    status?: DebugTrackerStatus | undefined;
};
export declare const DtoMeterMatchingResult$zodSchema: z.ZodType<DtoMeterMatchingResult>;
//# sourceMappingURL=dtometermatchingresult.d.ts.map