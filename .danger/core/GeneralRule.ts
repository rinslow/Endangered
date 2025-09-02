import "./danger-import";
import { DangerOrigin, DangerRule } from "./interfaces";
import { buildDangerMessage } from "./util";

export abstract class GeneralRule implements DangerRule {
  constructor(protected readonly danger: typeof dangerModule) {
    this.danger = danger;
  }

  abstract name(): string;
  abstract run(): Promise<void>;

  recommendation(): string | undefined {
    return undefined;
  }

  description(): string | undefined {
    return undefined;
  }

  protected fail(msg?: string, origin?: DangerOrigin): void {
    const markdownMessage = buildDangerMessage({
      ruleName: this.name(),
      status: "failed",
      msg,
      ruleDescription: this.description(),
      origin: origin,
      recommendation: this.recommendation(),
    });
    fail(markdownMessage);
  }

  protected warn(msg?: string, origin?: DangerOrigin): void {
    const markdownMessage = buildDangerMessage({
      ruleName: this.name(),
      status: "warned",
      msg,
      ruleDescription: this.description(),
      origin: origin,
      recommendation: this.recommendation(),
    });
    warn(markdownMessage);
  }

  protected info(msg?: string, origin?: DangerOrigin): void {
    const markdownMessage = buildDangerMessage({
      ruleName: this.name(),
      status: "notified",
      msg,
      ruleDescription: this.description(),
      origin: origin,
      recommendation: this.recommendation(),
    });
    message(markdownMessage);
  }
}
