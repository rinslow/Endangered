import { danger } from "danger";
import fs from "fs";

const RULES_DIRECTORY = "./.danger/rules"; // Danger is ran from repository root

// Discover all rules in the .danger/rules folder
const ruleClasses = fs.readdirSync(RULES_DIRECTORY).map((file) => {
  return require(`./rules/${file}`).default;
});

// Initialize all rules
const ruleInstances = ruleClasses.map((ruleClass) => {
  return new ruleClass(danger);
});

// Run all rules
ruleInstances.forEach(async (rule) => {
  await rule.run();
});
