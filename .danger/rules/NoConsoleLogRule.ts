import { DangerOrigin } from "../core/interfaces";
import { LineRule } from "../core/LineRule";

export default class NoConsoleLogRule extends LineRule {
  name(): string {
    return "No console.log";
  }

  description(): string {
    return "console.log is forbidden, please use designated logger objects instead";
  }

  isFileRelevant(path: string): boolean {
    const suffixes = [".ts", ".js", ".tsx", ".jsx"];
    return suffixes.some((suffix) => path.endsWith(suffix));
  }

  validateLine(filepath: string, line: string, lineNumber: number): void {
    if (line.includes("console.log")) {
      this.fail("console.log is forbidden, please use designated logger objects instead", new DangerOrigin({ file: filepath, line: lineNumber }));
    }
  }
}
