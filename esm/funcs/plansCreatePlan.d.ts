import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { DtoCreatePlanRequest } from "../models/dtocreateplanrequest.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Create plan
 *
 * @remarks
 * Use when defining a new pricing plan (e.g. Free, Pro, Enterprise). Attach prices and entitlements; customers subscribe to plans.
 */
export declare function plansCreatePlan(client$: FlexpriceCore, request: DtoCreatePlanRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=plansCreatePlan.d.ts.map