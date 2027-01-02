import type { InteractionType } from "discord-api-types/v10";
import type { ApplicationCommandMetadata } from "./application-command";
import type { ApplicationCommandAutocompleteMetadata } from "./autocomplete";
import type { MessageComponentMetadata } from "./message-component";
import type { ModalSubmitMetadata } from "./modal-submit";

export * from "./application-command";
export * from "./autocomplete";
export * from "./message-component";
export * from "./modal-submit";

export type Metadata =
  | ApplicationCommandMetadata
  | ApplicationCommandAutocompleteMetadata
  | MessageComponentMetadata
  | ModalSubmitMetadata;

export type MetadataByType<Type extends InteractionType> = Metadata & {
  type: Type;
};
