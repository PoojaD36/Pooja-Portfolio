import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto/login.dto';
interface AuthenticatedRequest extends Request {
    user: {
        id: string;
        name: string;
        email: string;
        isActive: boolean;
    };
}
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
    getProfile(request: AuthenticatedRequest): {
        success: boolean;
        message: string;
        data: {
            id: string;
            name: string;
            email: string;
            isActive: boolean;
        };
    };
}
export {};
