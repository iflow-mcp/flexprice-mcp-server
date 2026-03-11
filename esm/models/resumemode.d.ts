import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const ResumeMode: {
    readonly Immediate: "immediate";
    readonly Scheduled: "scheduled";
    readonly Auto: "auto";
};
export type ResumeMode = ClosedEnum<typeof ResumeMode>;
export declare const ResumeMode$zodSchema: z.ZodEnum<{
    auto: "auto";
    scheduled: "scheduled";
    immediate: "immediate";
}>;
//# sourceMappingURL=resumemode.d.ts.map