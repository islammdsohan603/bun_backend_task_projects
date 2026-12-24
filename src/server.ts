import { app } from "./app.js";
import { env } from "./config/env.js";

const server = async () => {
  try {
    app.listen(env.PORT, (err) => {
      if (err) {
        (console.log("Failed to start server:", err),
         process.exit(1))
      }
      console.log(`🚀 Server is running on http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.log("Server Failed", error);
    process.exitCode=1
  }
};

server();
