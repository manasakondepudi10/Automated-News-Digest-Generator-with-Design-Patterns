const ConfigService =
require("../src/config/ConfigService");

describe(
    "ConfigService Singleton",
    () => {
        test(
            "returns same instance",
            () => {
                const first =
                    ConfigService.getInstance();

                const second =
                    ConfigService.getInstance();

                expect(first).toBe(second);
            }
        );
    }
);