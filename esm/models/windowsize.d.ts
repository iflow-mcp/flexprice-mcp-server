import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const WindowSize: {
    readonly Month: "MONTH";
    readonly Minute: "MINUTE";
    readonly FifteenMIN: "15MIN";
    readonly ThirtyMIN: "30MIN";
    readonly Hour: "HOUR";
    readonly ThreeHOUR: "3HOUR";
    readonly SixHOUR: "6HOUR";
    readonly TwelveHOUR: "12HOUR";
    readonly Day: "DAY";
    readonly Week: "WEEK";
};
export type WindowSize = ClosedEnum<typeof WindowSize>;
export declare const WindowSize$zodSchema: z.ZodEnum<{
    MONTH: "MONTH";
    MINUTE: "MINUTE";
    "15MIN": "15MIN";
    "30MIN": "30MIN";
    HOUR: "HOUR";
    "3HOUR": "3HOUR";
    "6HOUR": "6HOUR";
    "12HOUR": "12HOUR";
    DAY: "DAY";
    WEEK: "WEEK";
}>;
//# sourceMappingURL=windowsize.d.ts.map