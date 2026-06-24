class HTMLBuilder {
    constructor() {
        this.parts = [];

        this.parts.push(`
<!DOCTYPE html>
<html>
<head>
<title>Daily News Digest</title>
</head>
<body>
`);
    }

    addHeader(title) {
        this.parts.push(`<h1>${title}</h1>`);
        return this;
    }

    addSection(category, articles) {
        this.parts.push(`<h2>${category}</h2>`);
        this.parts.push("<ul>");

        for (const article of articles) {
            this.parts.push(
                `<li><a href="${article.url}">${article.title}</a></li>`
            );
        }

        this.parts.push("</ul>");

        return this;
    }

    addFooter() {
        this.parts.push(
            `<footer>Generated on ${new Date().toISOString()}</footer>`
        );

        this.parts.push(`
</body>
</html>
`);
        return this;
    }

    build() {
        return this.parts.join("\n");
    }
}

module.exports = HTMLBuilder;