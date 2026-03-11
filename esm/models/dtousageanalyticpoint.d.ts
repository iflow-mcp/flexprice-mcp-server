import * as z from "zod";
export type DtoUsageAnalyticPoint = {
    computed_commitment_utilized_amount?: string | undefined;
    computed_overage_amount?: string | undefined;
    computed_true_up_amount?: string | undefined;
    cost?: string | undefined;
    event_count?: number | undefined;
    timestamp?: string | undefined;
    usage?: string | undefined;
};
export declare const DtoUsageAnalyticPoint$zodSchema: z.ZodType<DtoUsageAnalyticPoint>;
//# sourceMappingURL=dtousageanalyticpoint.d.ts.map