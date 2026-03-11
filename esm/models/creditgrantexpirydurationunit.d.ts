import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CreditGrantExpiryDurationUnit: {
    readonly Day: "DAY";
    readonly Week: "WEEK";
    readonly Month: "MONTH";
    readonly Year: "YEAR";
};
export type CreditGrantExpiryDurationUnit = ClosedEnum<typeof CreditGrantExpiryDurationUnit>;
export declare const CreditGrantExpiryDurationUnit$zodSchema: z.ZodEnum<{
    MONTH: "MONTH";
    DAY: "DAY";
    WEEK: "WEEK";
    YEAR: "YEAR";
}>;
//# sourceMappingURL=creditgrantexpirydurationunit.d.ts.map