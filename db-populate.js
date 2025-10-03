const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function main() {
  await prisma.expense.createMany({
    data: [
      { description: 'Pizza', payer: 'Alice', amount: 20.5, date: new Date('2025-10-01') },
      { description: 'Taxi', payer: 'Bob', amount: 15.0, date: new Date('2025-10-02') },
      { description: 'Coffee', payer: 'Alice', amount: 4.5, date: new Date('2025-10-03') }
    ]
  });
  console.log('Données ajoutées !');
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  });
