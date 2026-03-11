import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const PaymentStatus: {
    readonly Initiated: "INITIATED";
    readonly Pending: "PENDING";
    readonly Processing: "PROCESSING";
    readonly Succeeded: "SUCCEEDED";
    readonly Overpaid: "OVERPAID";
    readonly Failed: "FAILED";
    readonly Refunded: "REFUNDED";
    readonly PartiallyRefunded: "PARTIALLY_REFUNDED";
};
export type PaymentStatus = ClosedEnum<typeof PaymentStatus>;
export declare const PaymentStatus$zodSchema: z.ZodEnum<{
    INITIATED: "INITIATED";
    PENDING: "PENDING";
    PROCESSING: "PROCESSING";
    SUCCEEDED: "SUCCEEDED";
    OVERPAID: "OVERPAID";
    FAILED: "FAILED";
    REFUNDED: "REFUNDED";
    PARTIALLY_REFUNDED: "PARTIALLY_REFUNDED";
}>;
//# sourceMappingURL=paymentstatus.d.ts.map