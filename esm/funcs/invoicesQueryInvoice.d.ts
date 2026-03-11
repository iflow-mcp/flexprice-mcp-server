import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { InvoiceFilter } from "../models/invoicefilter.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Query invoices
 *
 * @remarks
 * Use when listing or searching invoices (e.g. admin view or customer history). Returns a paginated list; supports filtering by customer, status, date range.
 */
export declare function invoicesQueryInvoice(client$: FlexpriceCore, request: InvoiceFilter, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=invoicesQueryInvoice.d.ts.map