import type { APIInteraction } from "discord-api-types/v10";
import {
  ApplicationCommandOptionType,
  ApplicationCommandType,
  InteractionType,
} from "discord-api-types/v10";
import { describe, expect, it } from "vitest";
import {
  createBuilder,
  createMessageComponent,
  createModal,
  createSlashCommand,
  fetchHandler,
  SimpleInteractionHandlerRegistry,
  SimpleInteractionHandlerResolver,
} from "../src";

type Env = { PREFIX: string };
const env: Env = { PREFIX: "env" };

const role = createSlashCommand<Env>("role", "ロールを表示する")
  .guildIds(["1"])
  .option({
    type: ApplicationCommandOptionType.Role,
    name: "role",
    description: "ロール",
    required: true,
  })
  .handler(async (c, { env }) => {
    const { value } = c.getOption("role");
    return createBuilder(c)
      .reply()
      .content(`${env.PREFIX}:${c.getRole(String(value))?.name}`)
      .build();
  });

const button = createMessageComponent<Env>("button").handler(
  async (c, { env }) =>
    createBuilder(c)
      .reply()
      .content(`${env.PREFIX}:${c.raw.data.custom_id}`)
      .build(),
);

const modal = createModal<Env>("modal").handler(async (c, { env }) =>
  createBuilder(c)
    .reply()
    .content(`${env.PREFIX}:${c.getUser("2")?.username}`)
    .build(),
);

const registry = new SimpleInteractionHandlerRegistry();
registry.register(role);
registry.register(button);
registry.register(modal);
const { fetch } = fetchHandler(new SimpleInteractionHandlerResolver(registry));

const send = (interaction: object) =>
  fetch(
    new Request("https://example.com/interactions", {
      method: "POST",
      body: JSON.stringify(interaction satisfies object as APIInteraction),
    }),
    env,
  );

describe("fetchHandler", () => {
  it("responds to a ping", async () => {
    const res = await send({ type: InteractionType.Ping });
    expect(await res.json()).toEqual({ type: 1 });
  });

  it("passes a wrapped interaction to a command", async () => {
    const res = await send({
      type: InteractionType.ApplicationCommand,
      data: {
        type: ApplicationCommandType.ChatInput,
        name: "role",
        options: [
          { type: ApplicationCommandOptionType.Role, name: "role", value: "9" },
        ],
        resolved: { roles: { "9": { id: "9", name: "member" } } },
      },
    });
    expect(await res.json()).toEqual({
      type: 4,
      data: { content: "env:member" },
    });
  });

  it("handles a message component", async () => {
    const res = await send({
      type: InteractionType.MessageComponent,
      data: { custom_id: "button" },
    });
    expect(await res.json()).toEqual({
      type: 4,
      data: { content: "env:button" },
    });
  });

  it("handles a modal submit", async () => {
    const res = await send({
      type: InteractionType.ModalSubmit,
      data: {
        custom_id: "modal",
        resolved: { users: { "2": { username: "user" } } },
      },
    });
    expect(await res.json()).toEqual({
      type: 4,
      data: { content: "env:user" },
    });
  });

  it.each([
    [
      "command",
      { type: InteractionType.ApplicationCommand, data: { name: "x" } },
    ],
    [
      "component",
      { type: InteractionType.MessageComponent, data: { custom_id: "x" } },
    ],
  ])("returns 404 for an unknown %s", async (_, interaction) => {
    expect((await send(interaction)).status).toBe(404);
  });
});

describe("metadata", () => {
  it("keeps the command definition", () => {
    expect(role.metadata).toMatchObject({
      name: "role",
      description: "ロールを表示する",
      guildIds: ["1"],
      options: [{ name: "role", required: true }],
    });
  });
});
