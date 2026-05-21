#!/usr/bin/env node
import chalk from "chalk";
import arg from "arg";
import createLogger from "../src/logger.js";
import getConfig from "../src/config-mgr.js";
import start from "../src/start.js";

const logger = createLogger("bin");

try {
  const args = arg({
    "--start": Boolean,
  });

  logger.debug("Received args", args);

  if (Object.keys(args).length === 1) {
    usage();
    process.exit(0);
  }

  if (args["--start"]) {
    const config = getConfig();
    start(config);
  }
} catch (e) {
  logger.warning(e.message);
  console.log();
  usage();
}

function usage() {
  console.log(`${chalk.whiteBright("myowncli [CMD]")}
  ${chalk.greenBright("--start")}\tStarts myowncli`);
}
