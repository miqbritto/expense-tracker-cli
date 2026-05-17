#!/usr/bin/env node

import { Command } from "commander";
import { registerExpenseCommands } from "./commands/expense.commands";

const program = new Command();


program
    .name("track")
    .description("CLI to manage expenses")
    .version("1.0.0");

registerExpenseCommands(program)

program.parse(process.argv);