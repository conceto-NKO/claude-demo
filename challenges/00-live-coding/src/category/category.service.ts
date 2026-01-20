import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';
import { Category } from '@prisma/client';

@Injectable()
export class CategoryService {
    constructor(private prisma: PrismaService) {}

    async create(dto: CreateCategoryDto): Promise<Category> {
        return this.prisma.category.create({
            data: dto,
        });
    }

    async findAll(): Promise<Category[]> {
        return this.prisma.category.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: bigint): Promise<Category> {
        const category = await this.prisma.category.findUnique({
            where: { id },
        });
        if (!category) {
            throw new NotFoundException(`Category with ID ${id} not found`);
        }
        return category;
    }

    async update(id: bigint, dto: UpdateCategoryDto): Promise<Category> {
        await this.findOne(id);
        return this.prisma.category.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: bigint): Promise<void> {
        await this.findOne(id);
        await this.prisma.category.delete({
            where: { id },
        });
    }
}
