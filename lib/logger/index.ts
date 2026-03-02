export const logError = (message: string, meta?: unknown) => {
  console.error(message, meta);
};

export const logInfo = (message: string, meta?: unknown) => {
  if (process.env.NODE_ENV !== "production") {
    console.info(message, meta);
  }
};
