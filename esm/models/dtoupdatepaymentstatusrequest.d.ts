import * as z from "zod";
import { PaymentStatus } from "./paymentstatus.js";
export type DtoUpdatePaymentStatusRequest = {
    amount?: string | undefined;
    payment_status: PaymentStatus;
};
export declare const DtoUpdatePaymentStatusRequest$zodSchema: z.ZodType<DtoUpdatePaymentStatusRequest>;
//# sourceMappingURL=dtoupdatepaymentstatusrequest.d.ts.map