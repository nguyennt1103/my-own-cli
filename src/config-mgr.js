import Ajv from "ajv";
import createLogger from "./logger.js";
import { cosmiconfigSync } from "cosmiconfig";
import betterAjvErrors from "better-ajv-errors";

const logger = createLogger("config:mgr");

const ajv = new Ajv();

const schema = {
  type: "object",
  properties: {
    foo: {
      type: "integer",
    },
  },
  required: ["foo"],
  additionalProperties: false,
};

const configLoader = cosmiconfigSync("myowncli");

export default function getConfig() {
  const result = configLoader.search(process.cwd());

  if (!result) {
    logger.warning("Could not find configuration");
    process.exit(1);
  } else {
    const isValid = ajv.validate(schema, result.config);

    if (!isValid) {
      logger.warning("Invalid configuration");
      console.log();
      console.log(betterAjvErrors(schema, result.config, ajv.errors));
      process.exit(1);
    }

    logger.debug("Good configuration", result.config);
    return result.config;
  }
}
