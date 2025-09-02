import "./danger-import";
import { StructuredDiff } from "./danger-import";
import { GeneralRule } from "./GeneralRule";
import type { AddChange } from "parse-diff";

export abstract class LineRule extends GeneralRule {
  // From GeneralRule
  abstract name(): string;
  abstract description(): string;

  // From LineRule
  abstract isFileRelevant(path: string): boolean;
  abstract validateLine(filepath: string, line: string, lineNumber: number): void;

  async run(): Promise<void> {
    const modifiedFiles = this.danger.git.modified_files ?? [];
    const addedFiles = this.danger.git.created_files ?? [];
    const relevantFiles = [...modifiedFiles, ...addedFiles].filter((filepath) => this.isFileRelevant(filepath));

    const perFilePromises = relevantFiles.map(async (filepath) => {
      const diff = await this.danger.git.structuredDiffForFile(filepath);

      if (!diff?.chunks) {
        return;
      }

      for (const chunk of diff.chunks) {
        this.validateChunk(filepath, chunk);
      }
    });

    await Promise.all(perFilePromises);
  }

  protected validateChunk(filepath: string, chunk: StructuredDiff["chunks"][0]): void {
    const addChanges = chunk.changes.filter(({ type }) => type === "add") as AddChange[];

    addChanges.forEach(({ ln, content }) => {
      if (filepath.includes(".danger")) {
        return; // Danger rules are allowed to break the rules to specify them
      }
      const addedLine = content.substr(1); // Remove the + sign

      if (addedLine.includes("danger-ignore")) {
        return; // Danger rules are allowed to break the rules to specify them
      }

      this.validateLine(filepath, addedLine, ln);
    });
  }
}
