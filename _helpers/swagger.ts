import express from "express";
const router = express.Router();
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
import fs from "fs";

const swaggerDocument = YAML.parse(fs.readFileSync("./swagger.yaml", "utf8"));

router.use("/", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default router;
