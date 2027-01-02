import type { Snowflake } from "discord-api-types/globals";
import type { ApplicationCommandMetadata } from "../../metadata/application-command";
import { InteractionType } from "discord-api-types/v10";
import type { InteractionDefinition } from "../../handler/registry/registry";
import type { MessageApplicationCommandHandler } from "../../handler/application-command";
import type { BlankEnv } from "../../types";
import type { ApplicationCommandType } from "discord-api-types/v10";
import type { ApplicationCommandInteractionByType } from "../../wrapper";
import { createMessageApplicationCommandInteractionWrapper } from "../../wrapper";

export class MessageApplicationCommandFactory<Env extends BlankEnv> {
  constructor(private metadata: ApplicationCommandMetadata) {}

  guildIds(guildIds: Snowflake[] | (() => Snowflake[])) {
    if (guildIds) {
      return new MessageApplicationCommandFactory<Env>({
        ...this.metadata,
        guildIds: typeof guildIds === "function" ? guildIds() : guildIds,
      });
    } else {
      return this;
    }
  }

  handler(handler: MessageApplicationCommandHandler<boolean, Env>) {
    return {
      type: InteractionType.ApplicationCommand,
      metadata: this.metadata,
      handler: (component, context) =>
        handler(
          createMessageApplicationCommandInteractionWrapper(
            component as ApplicationCommandInteractionByType<ApplicationCommandType.Message>,
          ),
          context,
        ),
    } satisfies InteractionDefinition<InteractionType.ApplicationCommand, Env>;
  }
}

export const createMessageCommand = <Env extends BlankEnv = BlankEnv>(
  name: string,
  description: string,
) => {
  return new MessageApplicationCommandFactory<Env>({
    type: InteractionType.ApplicationCommand,
    name,
    description,
  });
};
