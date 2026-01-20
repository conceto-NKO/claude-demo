"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const category_service_1 = require("./category.service");
const prisma_service_1 = require("../prisma/prisma.service");
const common_1 = require("@nestjs/common");
describe('CategoryService', () => {
    let service;
    let prisma;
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
        const module = await testing_1.Test.createTestingModule({
            providers: [
                category_service_1.CategoryService,
                { provide: prisma_service_1.PrismaService, useValue: mockPrismaService },
            ],
        }).compile();
        service = module.get(category_service_1.CategoryService);
        prisma = module.get(prisma_service_1.PrismaService);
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
            await expect(service.findOne(999n)).rejects.toThrow(common_1.NotFoundException);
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
//# sourceMappingURL=category.service.spec.js.map