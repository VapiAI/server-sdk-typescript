import { VapiClient } from "../../src";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("WorkflowsClient", () => {
    test("create", async () => {
        const server = mockServerPool.createServer();
        const client = new VapiClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const request = { name: "Appointments", nodes: [], edges: [] };
        const response = {
            ...request,
            id: "workflow-id",
            orgId: "org-id",
            createdAt: "2026-01-01T00:00:00Z",
            updatedAt: "2026-01-01T00:00:00Z",
        };

        server
            .mockEndpoint()
            .post("/workflow")
            .jsonBody(request)
            .respondWith()
            .statusCode(201)
            .jsonBody(response)
            .build();

        expect(await client.workflows.create(request)).toEqual(response);
    });
});
