const {
    deduplicateArticles
} =
require("../src/utils/deduplicate");

describe(
    "Deduplication",
    () => {
        test(
            "removes duplicate urls",
            () => {
                const articles = [
                    {
                        title: "A",
                        url: "http://a.com"
                    },
                    {
                        title: "B",
                        url:
                            "https://www.a.com/"
                    },
                    {
                        title: "C",
                        url: "http://c.com"
                    }
                ];

                const result =
                    deduplicateArticles(
                        articles
                    );

                expect(result)
                    .toHaveLength(2);
            }
        );
    }
);