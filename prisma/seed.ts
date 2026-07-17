import { PrismaClient } from '../src/generated/prisma'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const seedDummy = process.env.SEED_DUMMY === 'true'

  if (seedDummy) {
    console.log('🌱 Seeding database with dummy testing data…')
  } else {
    console.log('🌱 Seeding database with clean production-ready template…')
  }

  // ─── Clean existing data ──────────────────────────────────────────────────
  console.log('🧹 Cleaning old data…')
  await prisma.auditLog.deleteMany()
  await prisma.ledgerEntry.deleteMany()
  await prisma.bankTransaction.deleteMany()
  await prisma.cashTransaction.deleteMany()
  await prisma.expense.deleteMany()
  await prisma.cosmeticSaleItem.deleteMany()
  await prisma.cosmeticSale.deleteMany()
  await prisma.supplierPurchaseItem.deleteMany()
  await prisma.supplierPurchase.deleteMany()
  await prisma.supplier.deleteMany()
  await prisma.customer.deleteMany()
  await prisma.expenseCategory.deleteMany()
  await prisma.paymentMethod.deleteMany()
  await prisma.cosmeticProduct.deleteMany()
  await prisma.cosmeticCategory.deleteMany()
  await prisma.setting.deleteMany()
  await prisma.user.deleteMany()

  // ─── 1. Users ─────────────────────────────────────────────────────────────
  console.log('👤 Seeding Users…')
  const users = []
  const passwordHash = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.create({
    data: {
      username: 'admin',
      password: passwordHash,
      fullName: 'Administrator',
      role: 'admin',
      isActive: true,
    }
  })
  users.push(admin)

  if (seedDummy) {
    for (let i = 2; i <= 5; i++) {
      const user = await prisma.user.create({
        data: {
          username: `staff_${i}`,
          password: passwordHash,
          fullName: `Staff Member ${i}`,
          role: i === 2 ? 'manager' : 'cashier',
          isActive: true,
        }
      })
      users.push(user)
    }
  }

  // ─── 2. Settings ──────────────────────────────────────────────────────────
  console.log('⚙️ Seeding Settings…')
  await prisma.setting.createMany({
    data: [
      { key: 'shopName', value: 'Al-Barakah Cosmetics' },
      { key: 'shopAddress', value: '123 Beauty Bazaar, Lahore, Pakistan' },
      { key: 'shopPhone', value: '+92-300-1234567' },
      { key: 'currency', value: 'PKR' },
      { key: 'invoiceFooter', value: 'Thank you for shopping! Quality guaranteed.' },
      { key: 'taxRate', value: '1.5' },
      { key: 'enableThermal', value: 'true' },
      { key: 'backupFrequency', value: 'daily' },
      { key: 'allowCreditSales', value: 'true' },
    ]
  })

  // ─── 3. Cosmetic Categories ───────────────────────────────────────────────
  console.log('🗂️ Seeding Cosmetic Categories…')
  const categories = await prisma.cosmeticCategory.createMany({
    data: [
      { name: 'Skincare', isActive: true },
      { name: 'Haircare', isActive: true },
      { name: 'Makeup', isActive: true },
      { name: 'Fragrance', isActive: true },
      { name: 'Accessories', isActive: true },
    ]
  })

  // ─── 4. Payment Methods ───────────────────────────────────────────────────
  console.log('💳 Seeding Payment Methods…')
  await prisma.paymentMethod.createMany({
    data: [
      { name: 'Cash', isActive: true },
      { name: 'Bank Transfer', isActive: true },
      { name: 'JazzCash', isActive: true },
      { name: 'EasyPaisa', isActive: true },
      { name: 'Card', isActive: true },
    ]
  })

  // ─── 5. Expense Categories ────────────────────────────────────────────────
  console.log('📈 Seeding Expense Categories…')
  await prisma.expenseCategory.createMany({
    data: [
      { name: 'Rent', isActive: true },
      { name: 'Electricity', isActive: true },
      { name: 'Salary', isActive: true },
      { name: 'Supplies', isActive: true },
      { name: 'Maintenance', isActive: true },
      { name: 'Miscellaneous', isActive: true },
    ]
  })

  if (!seedDummy) {
    console.log('✅ Clean database template seeded successfully!')
    return
  }

  // ─── 6. Customers (15 entries) ────────────────────────────────────────────
  console.log('👥 Seeding Customers…')
  for (let i = 1; i <= 15; i++) {
    await prisma.customer.create({
      data: {
        code: `C${String(i).padStart(6, '0')}`,
        name: `Customer ${i}`,
        phone: `+92-300-${1000000 + i}`,
        address: `${i} Market Road, Lahore`,
        balance: (i % 3 === 0) ? i * 2000 : 0,
        isActive: true,
      }
    })
  }

  // ─── 7. Suppliers (10 entries) ────────────────────────────────────────────
  console.log('🏭 Seeding Suppliers…')
  for (let i = 1; i <= 10; i++) {
    await prisma.supplier.create({
      data: {
        code: `S${String(i).padStart(6, '0')}`,
        name: `Supplier ${i}`,
        phone: `+92-321-${2000000 + i}`,
        company: `Cosmetics Corp ${i}`,
        balance: (i % 2 === 0) ? i * 5000 : 0,
        isActive: true,
      }
    })
  }

  // ─── 8. Cosmetic Products (20 entries) ────────────────────────────────────
  console.log('💄 Seeding Cosmetic Products…')
  const catData = await prisma.cosmeticCategory.findMany()
  for (let i = 1; i <= 20; i++) {
    const category = catData[i % catData.length]
    await prisma.cosmeticProduct.create({
      data: {
        sku: `SKU-${String(i).padStart(5, '0')}`,
        barcode: `BARCODE-${String(i).padStart(8, '0')}`,
        name: `Product ${i}`,
        brand: `Brand ${Math.ceil(i / 4)}`,
        unit: 'pcs',
        categoryId: category.id,
        costPrice: 500 + i * 100,
        sellingPrice: 1000 + i * 200,
        quantity: 10 + (i % 5),
        minStock: 5,
        isActive: true,
      }
    })
  }

  console.log('✅ Dummy testing database seeded successfully!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
