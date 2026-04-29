import { Body, Controller, HttpException, HttpStatus, Post } from "@nestjs/common";
import { Channel, MessageEntity } from "../../core/domain/message.entity";
import { SendMessageUseCase } from "../../application/use-cases/send-message.use-case";
import { randomUUID } from "crypto";

// would be class validator DTO class
interface SendMessageDto {
	recipient: string;
	channel: Channel;
	body: string;
}

@Controller('messages')
export class MessagesController {
	constructor(private readonly sendMessageUseCase: SendMessageUseCase) { }

	@Post()
	async sendMessage(@Body() dto: SendMessageDto) {
		try {
			const message = new MessageEntity(
				randomUUID(),
				dto.recipient,
				dto.channel,
				dto.body
			)

			await this.sendMessageUseCase.execute(message);

			return {
				id: message.id,
				status: message.status,
				updatedAt: message.updatedAt
			}
		} catch (error: unknown) {
			throw new HttpException((error ? error : "Error ocurred"), HttpStatus.BAD_REQUEST);
		}
	}
}