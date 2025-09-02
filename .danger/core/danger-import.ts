// DangerJS has a weird compile/runtime environment, but this is a stable detail!
// Extra files that want to import danger need this to make typescript happy.
//
// Briefly documented here:
// https://github.com/danger/danger-js/blob/main/docs/usage/extending-danger.html.md#writing-your-plugin

import type { DangerRuntimeContainer, Scheduleable, StructuredDiff } from "danger";
import type { DangerDSL, DangerDSLType } from "danger/distribution/dsl/DangerDSL";

export { StructuredDiff };

// Provides dev-time type structures for  `danger` - doesn't affect runtime.
declare global {
  let dangerModule: DangerDSLType;

  function warn(message: string, file?: string, line?: number): void;
  function fail(message: string, file?: string, line?: number): void;
  function markdown(message: string, file?: string, line?: number): void;
  function message(message: string, file?: string, line?: number): void;
  function schedule(asyncFunction: Scheduleable): void;
}
