import { InteractionType } from "discord-api-types/v10";
import type { InteractionDefinition } from "../handler/registry/registry";
import type { MessageComponentMetadata } from "../metadata/message-component";
import type { BlankEnv } from "../types";
import type { MessageComponentHandler } from "../handler/message-component";
import { createMessageComponentInteractionWrapper } from "../wrapper";

export class MessageComponent<Env extends BlankEnv> {
  constructor(private metadata: MessageComponentMetadata) {}

  handler(handler: MessageComponentHandler<boolean, Env>) {
    return {
      type: InteractionType.MessageComponent,
      metadata: this.metadata,
      handler: (component, context) =>
        handler(createMessageComponentInteractionWrapper(component), context),
    } satisfies InteractionDefinition<InteractionType.MessageComponent, Env>;
  }
}

export const createMessageComponent = <Env extends BlankEnv = BlankEnv>(
  customId: string,
) => {
  return new MessageComponent<Env>({
    type: InteractionType.MessageComponent,
    customId,
  });
};
