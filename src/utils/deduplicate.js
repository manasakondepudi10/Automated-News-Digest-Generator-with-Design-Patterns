function normalizeUrl(url) {
    return url
        .toLowerCase()
        .replace(/^https?:\/\//, "")
        .replace(/^www\./, "")
        .replace(/\/$/, "");
}

function deduplicateArticles(articles) {
    const seen = new Set();
    const unique = [];

    for (const article of articles) {
        const normalized = normalizeUrl(article.url);

        if (!seen.has(normalized)) {
            seen.add(normalized);
            unique.push(article);
        }
    }

    return unique;
}

module.exports = {
    normalizeUrl,
    deduplicateArticles
};