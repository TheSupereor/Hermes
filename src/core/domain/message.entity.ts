export type Channel = 'email' | 'sms' | 'whatsapp';
export type MessageStatus = 'pending' | 'sent' | 'failed' | 'delivered' | 'read';

export class MessageEntity {
    // Using readonly prevents external code from mutating the ID or creation date
    public readonly id: string;
    public readonly recipient: string;
    public readonly channel: Channel;
    public readonly body: string;
    public readonly createdAt: Date;

    // Private to force developers to use the methods below
    private _status: MessageStatus;
    private _updatedAt: Date;

    constructor(
        id: string,
        recipient: string,
        channel: Channel,
        body: string,
        status: MessageStatus = 'pending',
    ) {
        this.id = id;
        this.recipient = recipient;
        this.channel = channel;
        this.body = body;
        this._status = status;
        this.createdAt = new Date();
        this._updatedAt = new Date();
    }

    // Getters
    get status(): MessageStatus { return this._status; }
    get updatedAt(): Date { return this._updatedAt; }

    // BEHAVIOR: This is where business rules live!
    public markAsSent(): void {
        if (this._status !== 'pending') {
            throw new Error('Can only send pending messages'); // Business rule protection
        }
        this._status = 'sent';
        this._updatedAt = new Date();
    }

    public markAsFailed(): void {
        this._status = 'failed';
        this._updatedAt = new Date();
    }
}