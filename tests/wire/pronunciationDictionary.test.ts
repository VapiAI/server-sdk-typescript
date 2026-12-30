import type * as Vapi from "../../src/api/index";
import { VapiClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("ElevenLabs pronunciation dictionaries", () => {
    const path = "/provider/11labs/pronunciation-dictionary";
    const target = { provider: "11labs", resourceName: "pronunciation-dictionary" } as const;

    test("POST sends the name and alias rules", async () => {
        const server = mockServerPool.createServer();
        const client = new VapiClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const request = {
            ...target,
            name: "Brands",
            rules: [{ stringToReplace: "Vapi", type: "alias", alias: "Vappy" }],
        } satisfies Vapi.ProviderResourceControllerCreateProviderResourceRequest;

        server
            .mockEndpoint()
            .post(path)
            .jsonBody({ name: request.name, rules: request.rules })
            .respondWith()
            .statusCode(200)
            .jsonBody({})
            .build();
        await client.providerResources.providerResourceControllerCreateProviderResource(request);
    });

    test("PATCH sends phoneme rules and keeps the id in the path", async () => {
        const server = mockServerPool.createServer();
        const client = new VapiClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const request = {
            ...target,
            id: "id",
            rules: [{ stringToReplace: "test", type: "phoneme", alphabet: "ipa", phoneme: "tɛst" }],
        } satisfies Vapi.ProviderResourceControllerUpdateProviderResourceRequest;

        server
            .mockEndpoint()
            .patch(path + "/id")
            .jsonBody({ rules: request.rules })
            .respondWith()
            .statusCode(200)
            .jsonBody({})
            .build();
        await client.providerResources.providerResourceControllerUpdateProviderResource(request);
    });
});
