import { createApp } from './app';
import { connectMongo } from './db/mongo';
import { env } from './config/env';
import { ensureAdminAccount } from './services/bootstrapAdmin';

export async function startServer() {
  await connectMongo();
  await ensureAdminAccount();

  const app = createApp();
  app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend listening on http://localhost:${env.PORT}`);
  });
}

