import * as z from "zod";
import { DtoDebugTracker } from "./dtodebugtracker.js";
import { DtoEvent } from "./dtoevent.js";
import { DtoFeatureUsageInfo } from "./dtofeatureusageinfo.js";
import { EventProcessingStatusType } from "./eventprocessingstatustype.js";
export type DtoGetEventByIDResponse = {
    debug_tracker?: DtoDebugTracker | undefined;
    event?: DtoEvent | undefined;
    processed_events?: Array<DtoFeatureUsageInfo> | undefined;
    status?: EventProcessingStatusType | undefined;
};
export declare const DtoGetEventByIDResponse$zodSchema: z.ZodType<DtoGetEventByIDResponse>;
//# sourceMappingURL=dtogeteventbyidresponse.d.ts.map