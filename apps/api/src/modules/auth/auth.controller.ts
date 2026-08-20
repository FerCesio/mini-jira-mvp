import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'
import { AuthService } from './auth.service'
import { LoginDto, LoginSchema } from './dto/login.dto'
import { RegisterDto, RegisterSchema } from './dto/register.dto'

@Controller('/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  register(@Body() body: RegisterDto) {
    const dto = RegisterSchema.parse(body)
    return this.authService.register(dto)
  }

  @Post('/login')
  @HttpCode(HttpStatus.OK)
  login(@Body() body: LoginDto) {
    const dto = LoginSchema.parse(body)
    return this.authService.login(dto)
  }
}
