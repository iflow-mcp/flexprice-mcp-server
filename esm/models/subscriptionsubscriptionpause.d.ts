import * as z from "zod";
import { PauseMode } from "./pausemode.js";
import { PauseStatus } from "./pausestatus.js";
import { ResumeMode } from "./resumemode.js";
import { Status } from "./status.js";
export type SubscriptionSubscriptionPause = {
    created_at?: string | undefined;
    created_by?: string | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    original_period_end?: string | undefined;
    original_period_start?: string | undefined;
    pause_end?: string | undefined;
    pause_mode?: PauseMode | undefined;
    pause_start?: string | undefined;
    pause_status?: PauseStatus | undefined;
    reason?: string | undefined;
    resume_mode?: ResumeMode | undefined;
    resumed_at?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const SubscriptionSubscriptionPause$zodSchema: z.ZodType<SubscriptionSubscriptionPause>;
//# sourceMappingURL=subscriptionsubscriptionpause.d.ts.map