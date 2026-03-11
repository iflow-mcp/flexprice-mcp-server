import * as z from "zod";
import { DtoClonePlanRequest } from "./dtocloneplanrequest.js";
import { DtoPlanResponse } from "./dtoplanresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type PostPlansIdCloneRequest = {
    id: string;
    body: DtoClonePlanRequest;
};
export declare const PostPlansIdCloneRequest$zodSchema: z.ZodType<PostPlansIdCloneRequest>;
export type PostPlansIdCloneResponse = DtoPlanResponse | ErrorsErrorResponse;
export declare const PostPlansIdCloneResponse$zodSchema: z.ZodType<PostPlansIdCloneResponse>;
//# sourceMappingURL=postplansidcloneop.d.ts.map