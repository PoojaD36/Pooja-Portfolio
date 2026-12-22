import { AppService } from './app.service';
import { PrismaService } from './database/prisma/prisma.service';
export declare class AppController {
    private readonly appService;
    private readonly prismaService;
    constructor(appService: AppService, prismaService: PrismaService);
    getHello(): string;
    checkDatabase(): Promise<{
        success: boolean;
        message: string;
    }>;
}
