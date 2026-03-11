import * as z from "zod";
import { DtoSuccessResponse } from "./dtosuccessresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type TriggerInvoiceCommsWebhookRequest = {
    id: string;
};
export declare const TriggerInvoiceCommsWebhookRequest$zodSchema: z.ZodType<TriggerInvoiceCommsWebhookRequest>;
export type TriggerInvoiceCommsWebhookResponse = DtoSuccessResponse | ErrorsErrorResponse;
export declare const TriggerInvoiceCommsWebhookResponse$zodSchema: z.ZodType<TriggerInvoiceCommsWebhookResponse>;
//# sourceMappingURL=triggerinvoicecommswebhookop.d.ts.map