jest.mock(
    "../src/services/NewsApiClient"
);

const NewsApiClient =
require("../src/services/NewsApiClient");

describe(
    "Mock API Client",
    () => {
        test(
            "returns mocked data",
            async () => {
                NewsApiClient.mockImplementation(
                    () => ({
                        fetchNewsForCategory:
                            jest.fn()
                                .mockResolvedValue([
                                    {
                                        title:
                                            "Mock News",
                                        url:
                                            "http://mock.com"
                                    }
                                ])
                    })
                );

                const client =
                    new NewsApiClient();

                const result =
                    await client.fetchNewsForCategory(
                        "technology"
                    );

                expect(
                    result[0].title
                ).toBe(
                    "Mock News"
                );
            }
        );
    }
);