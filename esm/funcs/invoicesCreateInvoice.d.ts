import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { DtoCreateInvoiceRequest } from "../models/dtocreateinvoicerequest.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Create one-off invoice
 *
 * @remarks
 * Use when creating a manual or one-off invoice (e.g. custom charge or non-recurring billing). Invoice is created in draft; finalize when ready.
 */
export declare function invoicesCreateInvoice(client$: FlexpriceCore, request: DtoCreateInvoiceRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=invoicesCreateInvoice.d.ts.map