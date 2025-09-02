export interface DangerRule {
  name(): string; // Name of the rule
  run: () => Promise<void>; // Function to run the rule
}

export class DangerOrigin {
  file?: string;
  line?: number;
  freeText?: string;

  constructor({ file, line, freeText }: { file?: string; line?: number; freeText?: string } = {}) {
    this.file = file;
    this.line = line;
    this.freeText = freeText;
  }

  toString(): string {
    if (this.freeText) {
      return this.freeText;
    }
    if (this.file && this.line) {
      return `${this.file}:${this.line}`;
    }
    if (this.file) {
      return this.file;
    }
    return "Unknown";
  }
}
