import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const InvoiceCadence: {
    readonly Arrear: "ARREAR";
    readonly Advance: "ADVANCE";
};
export type InvoiceCadence = ClosedEnum<typeof InvoiceCadence>;
export declare const InvoiceCadence$zodSchema: z.ZodEnum<{
    ARREAR: "ARREAR";
    ADVANCE: "ADVANCE";
}>;
//# sourceMappingURL=invoicecadence.d.ts.map