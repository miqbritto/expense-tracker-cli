import { log } from "node:console";
import { Expense } from "../model/expense.model"
import { readFile, writeFile } from "../utils/fileHelper.util"

export class ExpenseService {

    private expenses : Expense[] = [];

    constructor(){
        this.expenses = readFile()
    }

    getNextId(): number {
        if(this.expenses.length === 0) return 1
        const lastId = Math.max(...this.expenses.map(e => e.id))
        return lastId + 1;
    }

    addExpense(description: string, amount: number): void{
        const newExpense: Expense = {
            id: this.getNextId(),
            amount: amount,
            description: description,
            date: new Date().toISOString()
        }

        this.expenses.push(newExpense);
        writeFile(this.expenses)
        console.log(`Expense added sucessfuly (ID: ${newExpense.id})`)
    }

    updateExpense(id: number, amount?: number, description?: string): void {
        const expense = this.expenses.find(e => e.id === id);
        if(!expense){
            console.log("Expense not found")
            return ;
        }
        expense.amount = amount ?? expense.amount;
        expense.description = description ?? expense.description;
        writeFile(this.expenses);
        console.log(`Expense updated sucessfuly (ID: ${expense.id})`)
    }

    deleteExpense(id: number): void {
        const index = this.expenses.findIndex(i => i.id === id);
        if(index === -1){
            console.log("Expense not found")
            return ;
        }
        this.expenses.splice(index, 1);
        writeFile(this.expenses);
        console.log(`Expense deleted sucessfuly`)
    }

    allExpenses(): void{
        console.log(this.expenses)
    }

    expensesSummary(){
        const amount = this.expenses.reduce((acc, e) => acc + Number(e.amount), 0);
        console.log(`Expenses summary: $${amount}`)
    }

    monthlyExpensesSummary(month: number){
        const selectedMonth = this.expenses.filter(e => {
            const date = new Date(e.date)
            return date.getMonth() + 1 === month
        });

        const amount = selectedMonth.reduce((acc, e) => acc + Number(e.amount), 0);
        
        const monthName = new Date(2025, month - 1).toLocaleString("en-US", {month: "long"});

        console.log(`Total expenses for ${monthName}: $${amount}`)
    }

}