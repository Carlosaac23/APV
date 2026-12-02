import app from './app.js';
import { env } from './config/env.js';

app.listen(env.PORT, (error: unknown) => {
  if (error) {
    console.error('Error starting the server:', error);
    throw error;
  }
  console.log(`Server working on http://localhost:${env.PORT}`);
});
