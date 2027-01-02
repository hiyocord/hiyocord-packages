import { InteractionType } from "discord-api-types/v10";
import type { InteractionDefinition } from "../handler/registry/registry";
import type { ModalSubmitMetadata } from "../metadata/modal-submit";
import type { BlankEnv } from "../types";
import type { ModalSubmitHandler } from "../handler/modal-submit";
import { createModalSubmitInteractionWrapper } from "../wrapper";

export class ModalSubmitFactory<Env extends BlankEnv> {
  constructor(private metadata: ModalSubmitMetadata) {}

  handler(handler: ModalSubmitHandler<boolean, Env>) {
    return {
      type: InteractionType.ModalSubmit,
      metadata: this.metadata,
      handler: (component, context) =>
        handler(createModalSubmitInteractionWrapper(component), context),
    } satisfies InteractionDefinition<InteractionType.ModalSubmit, Env>;
  }
}

export const createModal = <Env extends BlankEnv = BlankEnv>(
  customId: string,
) => {
  return new ModalSubmitFactory<Env>({
    type: InteractionType.ModalSubmit,
    customId,
  });
};
