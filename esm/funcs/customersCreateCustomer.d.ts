import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { DtoCreateCustomerRequest } from "../models/dtocreatecustomerrequest.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Create customer
 *
 * @remarks
 * Use when onboarding a new billing customer (e.g. sign-up or CRM sync). Ideal for linking via external_customer_id to your app's user id.
 */
export declare function customersCreateCustomer(client$: FlexpriceCore, request: DtoCreateCustomerRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=customersCreateCustomer.d.ts.map