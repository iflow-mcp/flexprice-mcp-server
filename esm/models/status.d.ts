import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const Status: {
    readonly Published: "published";
    readonly Deleted: "deleted";
    readonly Archived: "archived";
};
export type Status = ClosedEnum<typeof Status>;
export declare const Status$zodSchema: z.ZodEnum<{
    published: "published";
    deleted: "deleted";
    archived: "archived";
}>;
//# sourceMappingURL=status.d.ts.map