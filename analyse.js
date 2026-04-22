#!/usr/bin/env node

const readline = require('readline')
const fs = require('fs')
const yargs = require('yargs/yargs')
const { hideBin } = require('yargs/helpers')

const argv = yargs(hideBin(process.argv)).option('filename', {
  alias: 'f',
  type: 'string',
  description: 'Имя файла для логирования результатов партии',
  demandOption: true,
}).argv

const filename = argv.filename

const readerStream = fs.createReadStream(filename)

let data = ''
readerStream
  .setEncoding('UTF8')
  .on('data', (chank) => {
    data += chank
  })
  .on('end', () => {
    const lines = data.trim().split('\n')

    let totalGames = 0
    let wins = 0

    for (line of lines) {
      if (line.trim() === '') continue

      try {
        const parsedLine = JSON.parse(line)
        totalGames++
        if (parsedLine.result) wins++
      } catch (e) {
        console.log('Ошибка при чтении записи')
      }
    }

    console.log(
      `Всего игр: ${totalGames}, \nВыигранных: ${wins}, \nПроигранных: ${totalGames - wins}, \nПроцент побед: ${(wins / totalGames) * 100}, \nПроцент поражений: ${((totalGames - wins) / totalGames) * 100}`,
    )
  })
