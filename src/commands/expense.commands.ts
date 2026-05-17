import { Command } from "commander";
import { ExpenseService } from "../services/expense.service";

const service = new ExpenseService();

export function registerExpenseCommands(program: Command) {

  program
    .command("add")
    .description("Add a new expense")
    .argument("<description>", "Expense description")
    .argument("<amount>", "Expense amount")
    .action((description: string, amount: number) => {
      service.addExpense(description, amount);
    });

  program
    .command("list")
    .description("List all expenses")
    .action(() => {
        service.allExpenses();
    })
  
  program
    .command("update")
    .description("Update an expense")
    .argument("<id>", "Expense ID")
    .argument("<description>", "Expense description")
    .argument("<amount>", "Expense amount")
    .action((id: string, amount?: number, description?: string) => {
        service.updateExpense(Number(id), amount, description);
    })

  program
    .command("delete")
    .description("Delete an expense")
    .argument("<id>", "Expense ID")
    .action((id: string) => {
      service.deleteExpense(Number(id));
  });

  program
    .command("summary")
    .description("Show total expenses")
    .action(() => {
      service.expensesSummary();
    });

  program
    .command("summary:month")
    .description("Show expenses for a specific month")
    .argument("<month>", "Month (1-12)")
    .action((month: string) => {
      service.monthlyExpensesSummary(Number(month));
    });
}