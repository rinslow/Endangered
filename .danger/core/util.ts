import "./danger-import";
import { DangerOrigin } from "./interfaces";
export type RuleStatus = "failed" | "warned" | "notified" | "no-feedback";

interface BuildDangerMessageParams {
  ruleName: string;
  status: RuleStatus;
  msg?: string;
  ruleDescription?: string;
  origin?: DangerOrigin;
  recommendation?: string | null;
}

export function buildDangerMessage({ ruleName, status, msg, ruleDescription, origin, recommendation }: BuildDangerMessageParams): string {
  if (status === "no-feedback") {
    return "";
  }

  const header = `Rule *'${ruleName}'* ${status}` + (origin ? ` at ${origin.toString()}` : "");
  const lines = [header];

  if (ruleDescription) {
    lines.push("");
    lines.push("Description:");
    lines.push(ruleDescription);
  }

  if (msg) {
    lines.push("");
    lines.push("Message:");
    lines.push(msg);
  }

  if (recommendation) {
    lines.push("");
    lines.push("Recommendation:");
    lines.push(recommendation.toString());
  }

  return lines.join("\n");
}
