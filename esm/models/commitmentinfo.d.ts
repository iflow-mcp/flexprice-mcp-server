import * as z from "zod";
import { BillingPeriod } from "./billingperiod.js";
import { CommitmentType } from "./commitmenttype.js";
export type CommitmentInfo = {
    amount?: string | undefined;
    computed_commitment_utilized_amount?: string | undefined;
    computed_overage_amount?: string | undefined;
    computed_true_up_amount?: string | undefined;
    duration?: BillingPeriod | undefined;
    is_windowed?: boolean | undefined;
    overage_factor?: string | undefined;
    quantity?: string | undefined;
    true_up_enabled?: boolean | undefined;
    type?: CommitmentType | undefined;
};
export declare const CommitmentInfo$zodSchema: z.ZodType<CommitmentInfo>;
//# sourceMappingURL=commitmentinfo.d.ts.map