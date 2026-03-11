import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { UpdateInvoicePaymentStatusRequest } from "../models/updateinvoicepaymentstatusop.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Update invoice payment status
 *
 * @remarks
 * Use when reconciling payment status from an external gateway or manual entry (e.g. mark paid after bank confirmation).
 */
export declare function invoicesUpdateInvoicePaymentStatus(client$: FlexpriceCore, request: UpdateInvoicePaymentStatusRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=invoicesUpdateInvoicePaymentStatus.d.ts.map