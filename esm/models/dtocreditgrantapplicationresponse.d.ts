import * as z from "zod";
import { ApplicationStatus } from "./applicationstatus.js";
import { CreditGrantApplicationReason } from "./creditgrantapplicationreason.js";
import { Status } from "./status.js";
import { SubscriptionStatus } from "./subscriptionstatus.js";
export type DtoCreditGrantApplicationResponse = {
    application_reason?: CreditGrantApplicationReason | undefined;
    application_status?: ApplicationStatus | undefined;
    applied_at?: string | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    credit_grant_id?: string | undefined;
    credits?: number | undefined;
    environment_id?: string | undefined;
    failure_reason?: string | undefined;
    id?: string | undefined;
    idempotency_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    period_end?: string | undefined;
    period_start?: string | undefined;
    retry_count?: number | undefined;
    scheduled_for?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
    subscription_status_at_application?: SubscriptionStatus | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoCreditGrantApplicationResponse$zodSchema: z.ZodType<DtoCreditGrantApplicationResponse>;
//# sourceMappingURL=dtocreditgrantapplicationresponse.d.ts.map