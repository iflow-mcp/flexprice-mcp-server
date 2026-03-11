import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const PauseMode: {
    readonly Immediate: "immediate";
    readonly Scheduled: "scheduled";
    readonly PeriodEnd: "period_end";
};
export type PauseMode = ClosedEnum<typeof PauseMode>;
export declare const PauseMode$zodSchema: z.ZodEnum<{
    period_end: "period_end";
    scheduled: "scheduled";
    immediate: "immediate";
}>;
//# sourceMappingURL=pausemode.d.ts.map