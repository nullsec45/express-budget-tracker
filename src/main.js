import { web } from "./applications/web.js";
import { logger } from "./applications/logging.js";
import { AppDataSource } from "./database/data-source.js";


AppDataSource.initialize()
.then(() => {
    logger.info("Database connected successfully");

    web.listen(3000, () => {
        logger.info("App Start running on port 3000");
    });
})
.catch((error) => {
    logger.error("Failed to connect to database: " + error);
});

