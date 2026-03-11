import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const AlertCondition: {
    readonly Above: "above";
    readonly Below: "below";
};
export type AlertCondition = ClosedEnum<typeof AlertCondition>;
export declare const AlertCondition$zodSchema: z.ZodEnum<{
    above: "above";
    below: "below";
}>;
//# sourceMappingURL=alertcondition.d.ts.map