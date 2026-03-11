import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CreditGrantApplicationReason: {
    readonly FirstTimeRecurringCreditGrant: "first_time_recurring_credit_grant";
    readonly RecurringCreditGrant: "recurring_credit_grant";
    readonly OnetimeCreditGrant: "onetime_credit_grant";
};
export type CreditGrantApplicationReason = ClosedEnum<typeof CreditGrantApplicationReason>;
export declare const CreditGrantApplicationReason$zodSchema: z.ZodEnum<{
    first_time_recurring_credit_grant: "first_time_recurring_credit_grant";
    recurring_credit_grant: "recurring_credit_grant";
    onetime_credit_grant: "onetime_credit_grant";
}>;
//# sourceMappingURL=creditgrantapplicationreason.d.ts.map