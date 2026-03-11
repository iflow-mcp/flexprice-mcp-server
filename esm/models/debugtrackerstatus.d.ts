import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const DebugTrackerStatus: {
    readonly Unprocessed: "unprocessed";
    readonly NotFound: "not_found";
    readonly Found: "found";
    readonly Error: "error";
};
export type DebugTrackerStatus = ClosedEnum<typeof DebugTrackerStatus>;
export declare const DebugTrackerStatus$zodSchema: z.ZodEnum<{
    error: "error";
    unprocessed: "unprocessed";
    not_found: "not_found";
    found: "found";
}>;
//# sourceMappingURL=debugtrackerstatus.d.ts.map