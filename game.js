#!/usr/bin/env node

const readline = require('readline')
const fs = require('fs')
const path = require('path')
const yargs = require('yargs/yargs')
const { hideBin } = require('yargs/helpers')

const argv = yargs(hideBin(process.argv)).option('filename', {
  alias: 'f',
  type: 'string',
  description: 'Имя файла для логирования результатов партии',
  default: 'log.txt',
}).argv

const filename = argv.filename

if (!fs.existsSync(filename)) {
  fs.writeFileSync(filename, '')
}

const writerStream = fs.createWriteStream(filename, { flags: 'a' })

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: true,
})

const log = (secret, input) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    guessedNumber: secret,
    secretNumber: input,
    result: secret == input,
  }

  const log = JSON.stringify(logEntry) + '\n'
  writerStream.write(log, 'UTF8')
}

const check = (secret, input) => {
  const number = parseInt(input, 10)

  if (isNaN(number)) {
    console.log('Пожалуйста, введите число')
    return false
  }

  if (number == secret) {
    console.log(`Верно`)
  } else {
    console.log('Неверно')
  }

  log(secret, input)
}

const ask = () => {
  console.log('Введите число (1 или 2):\n')
  const secretNumber = Math.random() < 0.5 ? 1 : 2
  rl.question('', (input) => {
    const trimmedInput = input.trim()
    check(secretNumber, trimmedInput)
    ask()
  })
}

ask()
