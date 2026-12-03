import {describe,expect,it} from "vitest";
import {compactNumber,languageBreakdown} from "./utils";
describe("compactNumber",()=>{it("formats large values",()=>expect(compactNumber(1500)).toBe("1.5K"));});
describe("languageBreakdown",()=>{it("counts languages and ignores null",()=>{
 expect(languageBreakdown([{language:"TypeScript"},{language:"TypeScript"},{language:"Python"},{language:null}]))
 .toEqual([{name:"TypeScript",value:2},{name:"Python",value:1}]);
});});