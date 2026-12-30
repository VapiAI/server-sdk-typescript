import { VapiClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

it("sends the server secret when creating and updating an assistant", async () => {
    const mock = mockServerPool.createServer();
    const client = new VapiClient({ maxRetries: 0, token: "test", environment: mock.baseUrl });
    const body = { server: { secret: "test-secret" } };

    mock.mockEndpoint().post("/assistant").jsonBody(body).respondWith().statusCode(200).jsonBody({}).build();
    mock.mockEndpoint().patch("/assistant/id").jsonBody(body).respondWith().statusCode(200).jsonBody({}).build();

    await client.assistants.create({ server: { secret: "test-secret" } });
    await client.assistants.update({ id: "id", server: { secret: "test-secret" } });
});
