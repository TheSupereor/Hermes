import { PostgreSqlContainer, StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { Client } from "pg";

describe('Database Integration (Testcontainers)', () => {
	let container: StartedPostgreSqlContainer;
	let dbClient: Client;

	beforeAll(async () => {
		console.log('Starting PostgreSQL Container.');
		container = await new PostgreSqlContainer('postgres:15-alpine').start();
		console.log(`Container started on port: ${container.getPort()}`);

		dbClient = new Client({
			connectionString: container.getConnectionUri(),
		})

		await dbClient.connect();

		await dbClient.query(`
			CREATE TABLE messages (
				id UUID PRIMARY KEY,
				recipient VARCHAR(255) NOT NULL,
				status VARCHAR(50) NOT NULL
			);
		`);
	}, 30000);

	afterAll(async () => {
		console.log('Cleaning Docker Container');
		await dbClient.end();
		await container.stop();
	});

	it('should successfully insert and read a message from the real database', async () => {
		const testId = '123e4567-e89b-12d3-a456-426614174000'; // Standard UUID
    const recipient = '+5511999999999';
    const status = 'pending';

		await dbClient.query(
			'INSERT INTO messages (id, recipient, status) VALUES ($1, $2, $3)',
			[testId, recipient, status]
		);

		const result = await dbClient.query('SELECT * FROM messages WHERE id = $1', [testId]);
		expect(result.rows.length).toBe(1);
		expect(result.rows[0].status).toBe('pending');
		expect(result.rows[0].recipient).toBe(recipient);
	});
});