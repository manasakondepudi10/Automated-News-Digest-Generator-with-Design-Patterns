const fs = require("fs");
const path = require("path");

const ConfigService = require("./src/config/ConfigService");
const NewsApiClient = require("./src/services/NewsApiClient");
const HTMLBuilder = require("./src/builders/HTMLBuilder");

const {
    normalizeUrl,
    deduplicateArticles
} = require("./src/utils/deduplicate");

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
    console.log("Loading configuration...");

    const config = ConfigService.getInstance();
    const client = new NewsApiClient();

    const categorizedArticles = {};
    let allArticles = [];

    for (const category of config.getCategories()) {
        console.log(`Fetching ${category}...`);

        const articles =
            await client.fetchNewsForCategory(category);

        categorizedArticles[category] = articles;

        allArticles.push(...articles);

        await sleep(2000);
    }

    console.log(
        `Fetched ${allArticles.length} total articles`
    );

    const uniqueArticles =
        deduplicateArticles(allArticles);

    console.log(
        `After deduplication: ${uniqueArticles.length} unique articles`
    );

    const uniqueUrls = new Set(
        uniqueArticles.map(article =>
            normalizeUrl(article.url)
        )
    );

    for (const category of Object.keys(categorizedArticles)) {
        categorizedArticles[category] =
            categorizedArticles[category].filter(article =>
                uniqueUrls.has(
                    normalizeUrl(article.url)
                )
            );
    }

    const builder = new HTMLBuilder();

    builder.addHeader("Daily News Digest");

    for (const category of config.getCategories()) {
        builder.addSection(
            category,
            categorizedArticles[category]
        );
    }

    builder.addFooter();

    const outputFile = config.getOutputFile();

    fs.mkdirSync(
        path.dirname(outputFile),
        { recursive: true }
    );

    fs.writeFileSync(
        outputFile,
        builder.build(),
        "utf8"
    );

    console.log(
        `Digest generated successfully at ${outputFile}`
    );
}

if (require.main === module) {
    main().catch(error => {
        console.error("Application failed:", error);
        process.exit(1);
    });
}

module.exports = main;