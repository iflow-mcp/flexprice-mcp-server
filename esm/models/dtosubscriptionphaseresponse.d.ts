import * as z from "zod";
import { Status } from "./status.js";
export type DtoSubscriptionPhaseResponse = {
    created_at?: string | undefined;
    created_by?: string | undefined;
    end_date?: string | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    start_date?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoSubscriptionPhaseResponse$zodSchema: z.ZodType<DtoSubscriptionPhaseResponse>;
//# sourceMappingURL=dtosubscriptionphaseresponse.d.ts.map