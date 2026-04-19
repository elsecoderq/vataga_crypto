import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<import("./dto/auth.dto").AuthResponseDto>;
    login(loginDto: LoginDto): Promise<import("./dto/auth.dto").AuthResponseDto>;
}
