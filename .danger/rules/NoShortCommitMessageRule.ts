import { GeneralRule } from "../core/GeneralRule";
import { DangerOrigin } from "../core/interfaces";

class NoShortCommitMessageRule extends GeneralRule {
  MINIMUM_COMMIT_MESSAGE_LENGTH = 10;

  name(): string {
    return "No short commit messages";
  }

  description(): string {
    return `Short commit messages are not allowed in this repository, ` + `must be at least ${this.MINIMUM_COMMIT_MESSAGE_LENGTH} characters long`;
  }

  recommendation(): string | undefined {
    return "Please use `git rebase -i` and choose `reword`, to change the commit messages in this PR.";
  }

  async run(): Promise<void> {
    this.danger.git.commits.forEach((commit) => {
      if (commit.message.length < this.MINIMUM_COMMIT_MESSAGE_LENGTH) {
        this.fail(`Commit message '${commit.message}' is too short`, new DangerOrigin({ freeText: `Commit ${commit.sha}` }));
      }
    });

    return Promise.resolve();
  }
}

export default NoShortCommitMessageRule;
