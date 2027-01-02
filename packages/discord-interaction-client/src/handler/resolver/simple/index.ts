export * from "./application-command";
export * from "./message-component";
export * from "./modal-submit";

import type { InteractionHandlerRegistry } from "../../registry";
import { InteractionType } from "discord-api-types/v10";
import { DelegatingTypedInteractionHandlerResolver } from "../resolver";
import { SimpleApplicationCommandHandlerResolver } from "./application-command";
import { SimpleMessageComponentHandlerResolver } from "./message-component";
import { SimpleModalSubmitHandlerResolver } from "./modal-submit";

/**
 * シンプルなハンドラ解決を行う`InteractionHandlerResolver`の実装。
 */
export class SimpleInteractionHandlerResolver extends DelegatingTypedInteractionHandlerResolver {
  constructor(registry: InteractionHandlerRegistry) {
    super({
      [InteractionType.ApplicationCommand]:
        new SimpleApplicationCommandHandlerResolver(registry),
      [InteractionType.MessageComponent]:
        new SimpleMessageComponentHandlerResolver(registry),
      [InteractionType.ModalSubmit]: new SimpleModalSubmitHandlerResolver(
        registry,
      ),
    });
  }
}
