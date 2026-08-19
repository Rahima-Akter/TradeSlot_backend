type LogLevel = "info" | "warn" | "error" | "debug";

const formatMessage = (
  level: LogLevel,
  message: string,
  meta?: Record<string, unknown>,
) => {
  const timestamp = new Date().toISOString();
  const metaString = meta ? ` ${JSON.stringify(meta)}` : "";
  return `[${timestamp}] ${level.toUpperCase()}: ${message}${metaString}`;
};

export const logger = {
  info: (message: string, meta?: Record<string, unknown>) => {
    console.log(formatMessage("info", message, meta));
  },
  warn: (message: string, meta?: Record<string, unknown>) => {
    console.warn(formatMessage("warn", message, meta));
  },
  error: (message: string, meta?: Record<string, unknown>) => {
    console.error(formatMessage("error", message, meta));
  },
  debug: (message: string, meta?: Record<string, unknown>) => {
    if (process.env.NODE_ENV !== "production") {
      console.log(formatMessage("debug", message, meta));
    }
  },
};