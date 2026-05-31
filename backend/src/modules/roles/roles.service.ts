import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: { name: string; description?: string; permissions?: string[] }) {
    const existing = await this.prisma.adminRole.findUnique({ where: { name: dto.name } });
    if (existing) throw new ConflictException('Role already exists');

    return this.prisma.adminRole.create({
      data: {
        name: dto.name,
        description: dto.description,
        permissions: dto.permissions || [],
      },
    });
  }

  async findAll() {
    return this.prisma.adminRole.findMany({
      include: { _count: { select: { adminUsers: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const role = await this.prisma.adminRole.findUnique({
      where: { id },
      include: { adminUsers: { select: { id: true, email: true, firstName: true, lastName: true, isActive: true } } },
    });
    if (!role) throw new NotFoundException('Role not found');
    return role;
  }

  async update(id: string, dto: { name?: string; description?: string; permissions?: string[] }) {
    const role = await this.prisma.adminRole.findUnique({ where: { id } });
    if (!role) throw new NotFoundException('Role not found');
    if (role.isSystem) throw new ConflictException('Cannot modify system role');

    return this.prisma.adminRole.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const role = await this.prisma.adminRole.findUnique({ where: { id } });
    if (!role) throw new NotFoundException('Role not found');
    if (role.isSystem) throw new ConflictException('Cannot delete system role');

    const adminCount = await this.prisma.adminUser.count({ where: { roleId: id } });
    if (adminCount > 0) throw new ConflictException('Cannot delete role with assigned admins');

    await this.prisma.adminRole.delete({ where: { id } });
    return { message: 'Role deleted successfully' };
  }
}
