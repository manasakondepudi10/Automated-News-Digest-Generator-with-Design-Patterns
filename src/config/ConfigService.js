const fs = require("fs");
const path = require("path");

class ConfigService {
    static instance = null;

    constructor() {
        const configPath = path.join(process.cwd(), "config.json");

        if (!fs.existsSync(configPath)) {
            throw new Error("config.json not found");
        }

        this.config = JSON.parse(
            fs.readFileSync(configPath, "utf8")
        );
    }

    static getInstance() {
        if (!ConfigService.instance) {
            ConfigService.instance = new ConfigService();
        }

        return ConfigService.instance;
    }

    getApiKey() {
        return this.config.apiKey;
    }

    getCategories() {
        return this.config.categories;
    }

    getOutputFile() {
        return this.config.outputFile;
    }
}

module.exports = ConfigService;