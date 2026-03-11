import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { TriggerInvoiceCommsWebhookRequest } from "../models/triggerinvoicecommswebhookop.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Trigger invoice communication webhook
 *
 * @remarks
 * Use when sending an invoice to the customer (e.g. trigger email or Slack). Payload includes full invoice details for your integration.
 */
export declare function invoicesTriggerInvoiceCommsWebhook(client$: FlexpriceCore, request: TriggerInvoiceCommsWebhookRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=invoicesTriggerInvoiceCommsWebhook.d.ts.map