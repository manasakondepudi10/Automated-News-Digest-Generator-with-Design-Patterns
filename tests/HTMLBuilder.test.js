const HTMLBuilder =
require("../src/builders/HTMLBuilder");

describe(
    "HTML Builder",
    () => {
        test(
            "builds html incrementally",
            () => {
                const html =
                    new HTMLBuilder()
                        .addHeader("News")
                        .addSection(
                            "Technology",
                            [
                                {
                                    title: "Article",
                                    url: "http://a.com"
                                }
                            ]
                        )
                        .addFooter()
                        .build();

                expect(html)
                    .toContain("<h1>");

                expect(html)
                    .toContain("<h2>");

                expect(html)
                    .toContain("<ul>");

                expect(html)
                    .toContain("<li>");
            }
        );
    }
);