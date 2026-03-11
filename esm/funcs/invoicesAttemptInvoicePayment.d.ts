import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { AttemptInvoicePaymentRequest } from "../models/attemptinvoicepaymentop.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Attempt invoice payment
 *
 * @remarks
 * Use when paying an invoice with the customer's wallet balance (e.g. prepaid credits or balance applied at checkout).
 */
export declare function invoicesAttemptInvoicePayment(client$: FlexpriceCore, request: AttemptInvoicePaymentRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=invoicesAttemptInvoicePayment.d.ts.map