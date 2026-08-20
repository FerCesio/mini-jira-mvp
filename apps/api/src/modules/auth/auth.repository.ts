import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../common/prisma/prisma.service'
import { AuthUser } from './entities/auth-user.entity'

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByEmail(email: string): Promise<AuthUser | null> {
    return this.prisma.user.findUnique({ where: { email } })
  }

  create(data: { name: string; email: string; passwordHash: string }): Promise<AuthUser> {
    return this.prisma.user.create({ data })
  }
}
