/**
 * Генератор ADMIN_PASSWORD_HASH для .env.
 * Запуск: npx tsx server/scripts/hashPassword.ts 'ваш-пароль'
 */
import { hashPassword } from '../src/auth'

const password = process.argv[2]

if (!password) {
  console.error("Использование: npx tsx server/scripts/hashPassword.ts 'пароль'")
  process.exit(1)
}

console.log(hashPassword(password))
