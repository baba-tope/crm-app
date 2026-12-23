import 'dotenv/config'
import { defineConfig } from 'prisma/config'

// Prisma 7 reads the connection URL here rather than from schema.prisma.
// process.env (not env()) so `prisma generate` still runs where no database
// URL is set, such as a fresh install or CI.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL,
  },
})
