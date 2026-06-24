const axios = require("axios");
const ConfigService = require("../config/ConfigService");

class NewsApiClient {
    constructor() {
        this.config = ConfigService.getInstance();
    }

    async fetchNewsForCategory(category) {
        try {
            const response = await axios.get(
                "https://gnews.io/api/v4/top-headlines",
                {
                    params: {
                        token: this.config.getApiKey(),
                        category,
                        lang: "en",
                        max: 10
                    }
                }
            );

            return response.data.articles.map(article => ({
                title: article.title,
                url: article.url,
                source: article.source?.name || "Unknown",
                category
            }));
        } catch (error) {
    console.error(
        `Failed to fetch ${category} news:`,
        error.response?.data || error.message
    );

    return [];
}
    }
}

module.exports = NewsApiClient;