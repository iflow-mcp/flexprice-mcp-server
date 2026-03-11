import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { RecalculateInvoiceV2Request } from "../models/recalculateinvoicev2op.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Recalculate draft invoice (v2)
 *
 * @remarks
 * Recalculates a draft SUBSCRIPTION invoice in-place (replaces line items, reapplies credits/coupons/taxes). Use when subscription or usage data changed before finalizing.
 */
export declare function invoicesRecalculateInvoiceV2(client$: FlexpriceCore, request: RecalculateInvoiceV2Request, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=invoicesRecalculateInvoiceV2.d.ts.map