import { MessageEntity } from '../domain/message.entity';

// Discriminated Union: It's either a Success OR a Failure.
export type ProviderResult =
    | { success: true; externalMessageId: string }
    | { success: false; error: Error };

export interface ICommunicationProvider {
    /**
     * The channel this provider is responsible for (e.g., 'whatsapp', 'sms')
     * This helps our factory pattern know which provider to use!
     */
    readonly channelType: string;

    send(message: MessageEntity): Promise<ProviderResult>;
}