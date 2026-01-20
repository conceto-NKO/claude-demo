import { Test, TestingModule } from '@nestjs/testing';
import { CategoryService } from './category.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';

describe('CategoryService', () => {
    let service: CategoryService;
    let prisma: PrismaService;

    const mockCategory = {
        id: 1n,
        name: 'Electronics',
        description: 'Electronic devices',
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    const mockPrismaService = {
        category: {
            create: jest.fn(),
            findMany: jest.fn(),
            findUnique: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        },
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                CategoryService,
                { provide: PrismaService, useValue: mockPrismaService },
            ],
        }).compile();

        service = module.get<CategoryService>(CategoryService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('create', () => {
        it('should create a category', async () => {
            const dto = { name: 'Test', description: 'Test desc' };
            mockPrismaService.category.create.mockResolvedValue(mockCategory);

            const result = await service.create(dto);

            expect(mockPrismaService.category.create).toHaveBeenCalledWith({ data: dto });
            expect(result).toEqual(mockCategory);
        });
    });

    describe('findAll', () => {
        it('should return all categories', async () => {
            mockPrismaService.category.findMany.mockResolvedValue([mockCategory]);

            const result = await service.findAll();

            expect(result).toEqual([mockCategory]);
        });
    });

    describe('findOne', () => {
        it('should return a category by id', async () => {
            mockPrismaService.category.findUnique.mockResolvedValue(mockCategory);

            const result = await service.findOne(1n);

            expect(result).toEqual(mockCategory);
        });

        it('should throw NotFoundException if category not found', async () => {
            mockPrismaService.category.findUnique.mockResolvedValue(null);

            await expect(service.findOne(999n)).rejects.toThrow(NotFoundException);
        });
    });

    describe('update', () => {
        it('should update a category', async () => {
            const dto = { name: 'Updated' };
            mockPrismaService.category.findUnique.mockResolvedValue(mockCategory);
            mockPrismaService.category.update.mockResolvedValue({ ...mockCategory, ...dto });

            const result = await service.update(1n, dto);

            expect(result.name).toBe('Updated');
        });
    });

    describe('remove', () => {
        it('should remove a category', async () => {
            mockPrismaService.category.findUnique.mockResolvedValue(mockCategory);
            mockPrismaService.category.delete.mockResolvedValue(mockCategory);

            await service.remove(1n);

            expect(mockPrismaService.category.delete).toHaveBeenCalledWith({ where: { id: 1n } });
        });
    });
});
