#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');

const program = new Command();

program
  .name('hello-cli')
  .description('A simple CLI demo')
  .version('1.0.0');

// 默认命令
program
  .argument('[name]', 'who to greet', 'World')
  .action((name) => {
    console.log(chalk.green(`Hello, ${name}! 👋`));
  });

// greet 子命令
program
  .command('greet')
  .description('greet someone with a style')
  .option('-s, --shout', 'make it uppercase')
  .argument('[name]', 'person to greet','World')
  .action((name, options) => {
    let msg = `Hello, ${name}! 👋`;
    if (options.shout) msg = msg.toUpperCase();
    console.log(chalk.cyan(msg));
  });

// info 子命令
program
  .command('info')
  .description('show system info')
  .action(() => {
    console.log(chalk.yellow('System Info:'));
    console.log(`  Platform : ${process.platform}`);
    console.log(`  Node     : ${process.version}`);
    console.log(`  CWD      : ${process.cwd()}`);
  });

program.parse();
