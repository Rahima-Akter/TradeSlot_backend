import app from "./app";
import { env } from "./config/env";
import { logger } from "./lib/logger";

const startServer = () => {
  try {
    app.listen(env.PORT, () => {
      logger.info(`Server started successfully at http://localhost:${env.PORT}`, {
        port: env.PORT,
        environment: env.NODE_ENV,
      });
    });
  } catch (error) {
    logger.error("Failed to start server", {
      error: error instanceof Error ? error.message : "Unknown error",
    });
    process.exit(1);
  }
};

startServer();