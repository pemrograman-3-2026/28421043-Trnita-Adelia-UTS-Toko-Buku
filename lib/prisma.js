import "dotenv/config"
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '../generated/prisma/client.ts'


const adapter = new PrismaMariaDb({
  host: 'localhost',
  user: 'root',
  password: '',
  port: 3306,
  database: 'db_uas_toko_buku'
})

const prisma = new PrismaClient({ adapter })

export { prisma }