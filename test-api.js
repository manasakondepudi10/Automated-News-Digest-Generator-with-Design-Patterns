const axios = require("axios");

async function test() {
    const apiKey = "1509b731f2baa086a3710f21a7236375";

    const response = await axios.get(
        "https://gnews.io/api/v4/top-headlines",
        {
            params: {
                token: apiKey,
                category: "technology",
                lang: "en",
                max: 5
            }
        }
    );

    console.log(response.data);
}

test();