import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const PauseStatus: {
    readonly None: "none";
    readonly Active: "active";
    readonly Scheduled: "scheduled";
    readonly Completed: "completed";
    readonly Cancelled: "cancelled";
};
export type PauseStatus = ClosedEnum<typeof PauseStatus>;
export declare const PauseStatus$zodSchema: z.ZodEnum<{
    none: "none";
    cancelled: "cancelled";
    active: "active";
    scheduled: "scheduled";
    completed: "completed";
}>;
//# sourceMappingURL=pausestatus.d.ts.map