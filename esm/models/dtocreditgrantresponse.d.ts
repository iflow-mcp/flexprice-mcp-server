import * as z from "zod";
import { CreditGrantCadence } from "./creditgrantcadence.js";
import { CreditGrantExpiryDurationUnit } from "./creditgrantexpirydurationunit.js";
import { CreditGrantExpiryType } from "./creditgrantexpirytype.js";
import { CreditGrantPeriod } from "./creditgrantperiod.js";
import { CreditGrantScope } from "./creditgrantscope.js";
import { Status } from "./status.js";
export type DtoCreditGrantResponse = {
    cadence?: CreditGrantCadence | undefined;
    conversion_rate?: string | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    credit_grant_anchor?: string | undefined;
    credits?: string | undefined;
    end_date?: string | undefined;
    environment_id?: string | undefined;
    expiration_duration?: number | undefined;
    expiration_duration_unit?: CreditGrantExpiryDurationUnit | undefined;
    expiration_type?: CreditGrantExpiryType | undefined;
    id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    period?: CreditGrantPeriod | undefined;
    period_count?: number | undefined;
    plan_id?: string | undefined;
    priority?: number | undefined;
    scope?: CreditGrantScope | undefined;
    start_date?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
    tenant_id?: string | undefined;
    topup_conversion_rate?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoCreditGrantResponse$zodSchema: z.ZodType<DtoCreditGrantResponse>;
//# sourceMappingURL=dtocreditgrantresponse.d.ts.map