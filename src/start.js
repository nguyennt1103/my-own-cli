import createLogger from "./logger.js";

const logger = createLogger("commands:start");

export default function start(config) {
  logger.highlight("Starting myowncli");
  logger.debug("Received configuration", config);
}
