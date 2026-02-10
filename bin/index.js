#!/usr/bin/env node

import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";
import chalk from "chalk";
import ora from "ora";
// Update notifier
import updateNotifier from "update-notifier";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pkg = require("../package.json");

const notifier = updateNotifier({
  pkg,
  updateCheckInterval: 1000 * 60 * 60, // 1 hour
});

notifier.notify();

if (notifier.update) {
  console.log(
    chalk.yellow(`Update available ${pkg.version} → ${notifier.update.latest}`),
  );
  console.log(chalk.blue(`Run npm install -g ${pkg.name}@latest to update.\n`));
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// project name --> from user arg
const projectName = (process.argv[2] || "").trim();

// check if project name is provided
if (!projectName) {
  console.log(chalk.red("Please provide a project name"));
  console.log(chalk.blue("Usage: create-next-structure <project-name>"));
  process.exit(1);
}

// basic validation for folder name
const invalidNameChars = /[<>:"/\\|?*\x00-\x1F]/;
if (invalidNameChars.test(projectName)) {
  console.log(chalk.red("Invalid project name. Avoid special characters."));
  process.exit(1);
}

// Dirs
const targetDir = path.join(process.cwd(), projectName);
const templateDir = path.join(__dirname, "../templates");

// Create project function
async function createProject() {
  const spinner = ora("Creating project structure...").start();

  try {
    // Check template dir exists
    const templateExists = await fs.pathExists(templateDir);
    if (!templateExists) {
      spinner.fail("Template folder not found");
      console.error(chalk.red(`Missing template at: ${templateDir}`));
      process.exit(1);
    }

    // Prevent overwrite
    const targetExists = await fs.pathExists(targetDir);
    if (targetExists) {
      spinner.fail("Target folder already exists");
      console.error(chalk.red(`Folder already exists: ${targetDir}`));
      process.exit(1);
    }

    // copy template files to target dir
    await fs.copy(templateDir, targetDir, {
      filter: (src) => {
        const normalized = src.split(path.sep).join("/");
        if (normalized.includes("/node_modules/")) return false;
        if (normalized.includes("/.git/")) return false;
        return true;
      },
    });

    spinner.succeed("Project structure created successfully!");
    console.log(
      chalk.green(`Your Next.js project "${projectName}" has been created!`),
    );
    console.log(
      chalk.blue(`Navigate to the project directory: cd ${projectName}`),
    );
    console.log(chalk.blue("Install dependencies: npm install"));
    console.log(chalk.blue("Start development server: npm run dev"));
  } catch (err) {
    spinner.fail("Failed to create project structure");
    console.error(chalk.red(err));
    process.exit(1);
  }
}

createProject();
