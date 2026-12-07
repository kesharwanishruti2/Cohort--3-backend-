import { MCPAdapter } from "@langchain/mcp-adapters";

const adapter = new MCPAdapter({
    servers:{
          // Local server: adapter spawns it as a child process (stdio)
          calendar:{
            command:"node",
            args:["./mcpserver/server.js"],
          },
           // Remote server: Streamable HTTP is the default for a url
    docs: {
      url: "https://docs.langchain.com/mcp",
    },
    },
});

const tools = await adapter.listTools();
console.log(tools)
const agent = createAgent({
    model,
    tools:[...tools]
}) 