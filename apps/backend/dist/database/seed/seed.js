"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const bcryptjs_1 = require("bcryptjs");
const prisma_service_1 = require("../prisma/prisma.service");
async function seedAdmin() {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    if (!name || !email || !password) {
        throw new Error('ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required');
    }
    if (password.length < 8) {
        throw new Error('Admin password must contain at least 8 characters');
    }
    const prisma = new prisma_service_1.PrismaService();
    try {
        await prisma.$connect();
        const existingAdmin = await prisma.admin.findUnique({
            where: { email },
        });
        if (existingAdmin) {
            console.log('Admin account already exists.');
            return;
        }
        const hashedPassword = await (0, bcryptjs_1.hash)(password, 12);
        await prisma.admin.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        });
        console.log('Admin account created successfully.');
    }
    finally {
        await prisma.$disconnect();
    }
}
seedAdmin().catch((error) => {
    console.error('Admin seeding failed:', error);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map