import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const EventProcessingStatusType: {
    readonly Processed: "processed";
    readonly Processing: "processing";
    readonly Failed: "failed";
};
export type EventProcessingStatusType = ClosedEnum<typeof EventProcessingStatusType>;
export declare const EventProcessingStatusType$zodSchema: z.ZodEnum<{
    failed: "failed";
    processed: "processed";
    processing: "processing";
}>;
//# sourceMappingURL=eventprocessingstatustype.d.ts.map