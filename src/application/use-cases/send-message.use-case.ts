import { MessageEntity } from "../../core/domain/message.entity";
import { ICommunicationProvider } from "../../core/ports/communication-provider.port";


export class SendMessageUseCase {
	private readonly providersMap: Map<string, ICommunicationProvider>;

	constructor(
		providers: ICommunicationProvider[],
	) {
		this.providersMap = new Map();
		for (const provider of providers) {
			this.providersMap.set(provider.channelType, provider);
		}
	}

	public async execute(message: MessageEntity): Promise<void> {
		// find provider
		const provider = this.providersMap.get(message.channel);

		if (!provider) {
			message.markAsFailed();
			throw new Error(`Provider not found for channel ${message.channel}`);
		}

		// attempt to send
		const result = await provider.send(message);

		//update the domain entity
		if (result.success) {
			message.markAsSent();
		} else {
			message.markAsFailed();
			console.error(`Failed to send message ${message.id}: ${result.error.message}`);
		}
	}

}