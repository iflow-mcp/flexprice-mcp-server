import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CreditGrantCadence: {
    readonly Onetime: "ONETIME";
    readonly Recurring: "RECURRING";
};
export type CreditGrantCadence = ClosedEnum<typeof CreditGrantCadence>;
export declare const CreditGrantCadence$zodSchema: z.ZodEnum<{
    RECURRING: "RECURRING";
    ONETIME: "ONETIME";
}>;
//# sourceMappingURL=creditgrantcadence.d.ts.map