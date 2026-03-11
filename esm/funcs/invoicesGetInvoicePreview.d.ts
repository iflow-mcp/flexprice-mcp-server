import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { DtoGetPreviewInvoiceRequest } from "../models/dtogetpreviewinvoicerequest.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Get invoice preview
 *
 * @remarks
 * Use when showing a customer what they will be charged (e.g. preview before checkout or plan change). No invoice is created.
 */
export declare function invoicesGetInvoicePreview(client$: FlexpriceCore, request: DtoGetPreviewInvoiceRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=invoicesGetInvoicePreview.d.ts.map