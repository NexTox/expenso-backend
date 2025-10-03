const fs = require('fs');
const path = require('path');

// services/expenses.js
const { PrismaClient } = require('../generated/prisma'); // chemin vers ton client généré
const prisma = new PrismaClient();


const EXPENSES_FILE_PATH = path.join(__dirname, '../data/expenses.json');
const EXPENSES_INIT_FILE_PATH = path.join(__dirname, '../data/expenses.init.json');

async function getAllExpenses() {
  return await prisma.expense.findMany({
    orderBy: { date: 'desc' } // si tu fais du tri
  });
}

async function addExpense(expense) {
  const createdExpense = await prisma.expense.create({
    data: expense
  });
  return createdExpense;
}

async function resetExpenses() {
  const initData = fs.readFileSync(EXPENSES_INIT_FILE_PATH, 'utf8');
  fs.writeFileSync(EXPENSES_FILE_PATH, initData);
  return JSON.parse(initData);
}

module.exports = {
  getAllExpenses,
  addExpense,
  resetExpenses,
};
