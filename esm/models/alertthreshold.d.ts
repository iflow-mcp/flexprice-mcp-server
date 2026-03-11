import * as z from "zod";
import { AlertCondition } from "./alertcondition.js";
export type AlertThreshold = {
    condition?: AlertCondition | undefined;
    threshold?: number | undefined;
};
export declare const AlertThreshold$zodSchema: z.ZodType<AlertThreshold>;
//# sourceMappingURL=alertthreshold.d.ts.map