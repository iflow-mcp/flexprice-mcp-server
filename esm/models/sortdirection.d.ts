import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const SortDirection: {
    readonly Asc: "asc";
    readonly Desc: "desc";
};
export type SortDirection = ClosedEnum<typeof SortDirection>;
export declare const SortDirection$zodSchema: z.ZodEnum<{
    asc: "asc";
    desc: "desc";
}>;
//# sourceMappingURL=sortdirection.d.ts.map