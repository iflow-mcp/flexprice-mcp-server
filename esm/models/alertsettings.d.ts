import * as z from "zod";
import { AlertThreshold } from "./alertthreshold.js";
export type AlertSettings = {
    alert_enabled?: boolean | undefined;
    critical?: AlertThreshold | undefined;
    info?: AlertThreshold | undefined;
    warning?: AlertThreshold | undefined;
};
export declare const AlertSettings$zodSchema: z.ZodType<AlertSettings>;
//# sourceMappingURL=alertsettings.d.ts.map