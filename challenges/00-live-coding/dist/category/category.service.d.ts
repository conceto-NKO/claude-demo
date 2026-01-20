import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';
import { Category } from '@prisma/client';
export declare class CategoryService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateCategoryDto): Promise<Category>;
    findAll(): Promise<Category[]>;
    findOne(id: bigint): Promise<Category>;
    update(id: bigint, dto: UpdateCategoryDto): Promise<Category>;
    remove(id: bigint): Promise<void>;
}
