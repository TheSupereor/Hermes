import { Injectable, Logger } from "@nestjs/common";
import { ICommunicationProvider, ProviderResult } from "../../../core/ports/communication-provider.port";
import { MessageEntity } from "../../../core/domain/message.entity";

@Injectable()
export class MockWhatsappProvider implements ICommunicationProvider {
	private readonly logger = new Logger(MockWhatsappProvider.name);

	public readonly channelType: string = 'whatsapp';

	public async send(message: MessageEntity): Promise<ProviderResult> {
		this.logger.log(`[MOCK SEND] Channel: ${message.channel} | To: ${message.recipient} | Body: "${message.body}"`)
	
		await new Promise(resolve => setTimeout(resolve, 500));

		// simulate response
		return { success: true, externalMessageId: `mock-meta-id-${Date.now()}`};
	}
}

