#!/usr/bin/env node
const chalk = require('chalk')
const boxen = require('boxen')

const rows = [
  ['Work', chalk.white('Software developer at SanDisk')],
  ['Believes', chalk.white("Dijkstra's algorithm is witchcraft")],
  ['GitHub', chalk.cyan('https://github.com/Chitransh-j')],
  ['LinkedIn', chalk.cyan('https://www.linkedin.com/in/chitransh-jawere-878497232/')],
  ['X', chalk.cyan('https://x.com/ChitranshJawere')],
  ['Web', chalk.cyan('https://chitransh-portfolio-lake.vercel.app/')],
]

const heading = `${chalk.white.bold('Chitransh Jawere')} / ${chalk.cyan('@Chitransh-j')}`
const lines = rows.map(([label, value]) => `${chalk.white.bold(`${label}:`.padStart(9))}  ${value}`)

console.log(
  boxen([heading, '', ...lines].join('\n'), {
    padding: 1,
    margin: 1,
    borderStyle: 'round',
    borderColor: 'green',
  })
)
