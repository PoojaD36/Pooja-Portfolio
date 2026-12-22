import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        success: boolean;
        message: string;
        data: {
            access_token: string;
            admin: {
                id: string;
                name: string;
                email: string;
            };
        };
    }>;
}
