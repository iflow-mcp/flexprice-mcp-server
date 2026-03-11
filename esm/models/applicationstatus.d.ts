import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const ApplicationStatus: {
    readonly Applied: "applied";
    readonly Failed: "failed";
    readonly Pending: "pending";
    readonly Skipped: "skipped";
    readonly Cancelled: "cancelled";
};
export type ApplicationStatus = ClosedEnum<typeof ApplicationStatus>;
export declare const ApplicationStatus$zodSchema: z.ZodEnum<{
    applied: "applied";
    failed: "failed";
    pending: "pending";
    skipped: "skipped";
    cancelled: "cancelled";
}>;
//# sourceMappingURL=applicationstatus.d.ts.map