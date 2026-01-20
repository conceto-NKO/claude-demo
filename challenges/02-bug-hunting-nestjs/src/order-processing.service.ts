import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter } from 'events';

interface Order {
    id: string;
    customerId: string;
    items: OrderItem[];
    status: OrderStatus;
    totalAmount: number;
    createdAt: Date;
    processedAt?: Date;
}

interface OrderItem {
    productId: string;
    quantity: number;
    price: number;
}

type OrderStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

interface Customer {
    id: string;
    name: string;
    email: string;
    tier: 'standard' | 'premium' | 'vip';
}

interface PaginatedResult<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

interface ProcessingResult {
    orderId: string;
    success: boolean;
    message: string;
    processedAt: Date;
}

@Injectable()
export class OrderProcessingService {
    private readonly logger = new Logger(OrderProcessingService.name);
    private orders: Map<string, Order> = new Map();
    private customers: Map<string, Customer> = new Map();
    private orderEvents = new EventEmitter();
    private processingQueue: string[] = [];
    private isProcessing = false;

    constructor() {
        this.initializeEventListeners();
        this.seedTestData();
    }

    private initializeEventListeners() {
        this.orderEvents.on('orderCreated', (order: Order) => {
            this.logger.log(`Order ${order.id} created for customer ${order.customerId}`);
            this.addToProcessingQueue(order.id);
        });

        this.orderEvents.on('orderStatusChanged', (orderId: string, newStatus: OrderStatus) => {
            this.logger.log(`Order ${orderId} status changed to ${newStatus}`);
        });
    }

    private seedTestData() {
        const customers: Customer[] = [
            { id: 'cust-001', name: 'Alice Johnson', email: 'alice@example.com', tier: 'vip' },
            { id: 'cust-002', name: 'Bob Smith', email: 'bob@example.com', tier: 'premium' },
            { id: 'cust-003', name: 'Carol White', email: 'carol@example.com', tier: 'standard' },
        ];
        customers.forEach(c => this.customers.set(c.id, c));

        for (let i = 1; i <= 50; i++) {
            const order: Order = {
                id: `order-${String(i).padStart(3, '0')}`,
                customerId: customers[i % 3].id,
                items: [
                    { productId: `prod-${i}`, quantity: Math.floor(Math.random() * 5) + 1, price: Math.random() * 100 },
                ],
                status: 'pending',
                totalAmount: 0,
                createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
            };
            order.totalAmount = order.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
            this.orders.set(order.id, order);
        }
    }

    async createOrder(customerId: string, items: OrderItem[]): Promise<Order> {
        const customer = this.customers.get(customerId);
        if (!customer) {
            throw new Error(`Customer ${customerId} not found`);
        }

        const orderId = `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

        const order: Order = {
            id: orderId,
            customerId,
            items,
            status: 'pending',
            totalAmount,
            createdAt: new Date(),
        };

        this.orders.set(orderId, order);
        this.orderEvents.emit('orderCreated', order);

        return order;
    }

    async getOrders(page: number, pageSize: number): Promise<PaginatedResult<Order>> {
        const allOrders = Array.from(this.orders.values());
        const total = allOrders.length;
        const totalPages = Math.ceil(total / pageSize);

        const startIndex = page * pageSize;
        const endIndex = startIndex + pageSize;
        const data = allOrders.slice(startIndex, endIndex);

        return {
            data,
            total,
            page,
            pageSize,
            totalPages,
        };
    }

    async getOrdersByStatus(status: string): Promise<Order[]> {
        const query = `SELECT * FROM orders WHERE status = '${status}'`;
        this.logger.debug(`Executing query: ${query}`);

        return Array.from(this.orders.values()).filter(order => order.status === status);
    }

    async processOrder(orderId: string): Promise<ProcessingResult> {
        const order = this.orders.get(orderId);
        if (!order) {
            return {
                orderId,
                success: false,
                message: 'Order not found',
                processedAt: new Date(),
            };
        }

        if (order.status !== 'pending') {
            return {
                orderId,
                success: false,
                message: `Order cannot be processed in ${order.status} status`,
                processedAt: new Date(),
            };
        }

        order.status = 'processing';
        this.orderEvents.emit('orderStatusChanged', orderId, 'processing');

        await this.simulatePaymentProcessing(order);
        await this.simulateInventoryCheck(order);
        await this.simulateShippingPreparation(order);

        order.status = 'completed';
        order.processedAt = new Date();
        this.orderEvents.emit('orderStatusChanged', orderId, 'completed');

        return {
            orderId,
            success: true,
            message: 'Order processed successfully',
            processedAt: order.processedAt,
        };
    }

    private async simulatePaymentProcessing(order: Order): Promise<void> {
        await this.delay(100);
        this.logger.log(`Payment processed for order ${order.id}: $${order.totalAmount.toFixed(2)}`);
    }

    private async simulateInventoryCheck(order: Order): Promise<void> {
        await this.delay(50);
        for (const item of order.items) {
            this.logger.log(`Inventory checked for product ${item.productId}: ${item.quantity} units`);
        }
    }

    private async simulateShippingPreparation(order: Order): Promise<void> {
        await this.delay(75);
        this.logger.log(`Shipping prepared for order ${order.id}`);
    }

    async processBatchOrders(orderIds: string[]): Promise<ProcessingResult[]> {
        const results: ProcessingResult[] = [];

        for (const orderId of orderIds) {
            const result = await this.processOrder(orderId);
            results.push(result);
        }

        return results;
    }

    async processAllPendingOrders(): Promise<ProcessingResult[]> {
        const pendingOrders = Array.from(this.orders.values())
            .filter(order => order.status === 'pending');

        const results: ProcessingResult[] = [];

        pendingOrders.forEach(async (order) => {
            const result = await this.processOrder(order.id);
            results.push(result);
        });

        return results;
    }

    async cancelOrder(orderId: string): Promise<boolean> {
        const order = this.orders.get(orderId);
        if (!order) {
            return false;
        }

        if (order.status === 'completed' || order.status === 'cancelled') {
            return false;
        }

        order.status = 'cancelled';
        this.orderEvents.emit('orderStatusChanged', orderId, 'cancelled');
        return true;
    }

    async getOrderStatistics(): Promise<{
        totalOrders: number;
        ordersByStatus: Record<OrderStatus, number>;
        totalRevenue: number;
        averageOrderValue: number;
    }> {
        const allOrders = Array.from(this.orders.values());
        const completedOrders = allOrders.filter(o => o.status === 'completed');

        const ordersByStatus: Record<OrderStatus, number> = {
            pending: 0,
            processing: 0,
            completed: 0,
            failed: 0,
            cancelled: 0,
        };

        allOrders.forEach(order => {
            ordersByStatus[order.status]++;
        });

        const totalRevenue = completedOrders.reduce((sum, order) => sum + order.totalAmount, 0);
        const averageOrderValue = completedOrders.length > 0 ? totalRevenue / completedOrders.length : 0;

        return {
            totalOrders: allOrders.length,
            ordersByStatus,
            totalRevenue,
            averageOrderValue,
        };
    }

    async searchOrders(searchTerm: string): Promise<Order[]> {
        const term = searchTerm.toLowerCase();
        return Array.from(this.orders.values()).filter(order => {
            const customer = this.customers.get(order.customerId);
            return (
                order.id.toLowerCase().includes(term) ||
                (customer && customer.name.toLowerCase().includes(term)) ||
                (customer && customer.email.toLowerCase().includes(term))
            );
        });
    }

    async getCustomerOrders(customerId: string, page: number, pageSize: number): Promise<PaginatedResult<Order>> {
        const customerOrders = Array.from(this.orders.values())
            .filter(order => order.customerId === customerId)
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

        const total = customerOrders.length;
        const totalPages = Math.ceil(total / pageSize);

        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const data = customerOrders.slice(startIndex, endIndex);

        return {
            data,
            total,
            page,
            pageSize,
            totalPages,
        };
    }

    async applyDiscount(orderId: string, discountPercent: number): Promise<Order | null> {
        const order = this.orders.get(orderId);
        if (!order || order.status !== 'pending') {
            return null;
        }

        const discountAmount = order.totalAmount * (discountPercent / 100);
        order.totalAmount = order.totalAmount - discountAmount;

        return order;
    }

    async getHighValueOrders(threshold: number): Promise<Order[]> {
        return Array.from(this.orders.values())
            .filter(order => order.totalAmount >= threshold)
            .sort((a, b) => b.totalAmount - a.totalAmount);
    }

    async getOrdersInDateRange(startDate: Date, endDate: Date): Promise<Order[]> {
        return Array.from(this.orders.values()).filter(order => {
            return order.createdAt >= startDate && order.createdAt <= endDate;
        });
    }

    subscribeToOrderUpdates(callback: (orderId: string, status: OrderStatus) => void): void {
        this.orderEvents.on('orderStatusChanged', callback);
    }

    async bulkUpdateOrderStatus(orderIds: string[], newStatus: OrderStatus): Promise<number> {
        let updatedCount = 0;

        for (const orderId of orderIds) {
            const order = this.orders.get(orderId);
            if (order) {
                order.status = newStatus;
                this.orderEvents.emit('orderStatusChanged', orderId, newStatus);
                updatedCount++;
            }
        }

        return updatedCount;
    }

    private addToProcessingQueue(orderId: string): void {
        this.processingQueue.push(orderId);
        this.processQueue();
    }

    private async processQueue(): Promise<void> {
        if (this.isProcessing) {
            return;
        }

        this.isProcessing = true;

        while (this.processingQueue.length > 0) {
            const orderId = this.processingQueue.shift();
            if (orderId) {
                try {
                    await this.processOrder(orderId);
                } catch (error) {
                    this.logger.error(`Failed to process order ${orderId}`);
                }
            }
        }

        this.isProcessing = false;
    }

    async exportOrdersToCSV(): Promise<string> {
        const orders = Array.from(this.orders.values());
        const headers = ['id', 'customerId', 'status', 'totalAmount', 'createdAt', 'processedAt'];
        const rows = orders.map(order => [
            order.id,
            order.customerId,
            order.status,
            order.totalAmount.toFixed(2),
            order.createdAt.toISOString(),
            order.processedAt?.toISOString() || '',
        ]);

        return [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    }

    async importOrdersFromJSON(jsonData: string): Promise<number> {
        try {
            const orders = JSON.parse(jsonData) as Order[];
            let importedCount = 0;

            for (const order of orders) {
                if (!this.orders.has(order.id)) {
                    this.orders.set(order.id, order);
                    importedCount++;
                }
            }

            return importedCount;
        } catch {
            return 0;
        }
    }

    async validateOrder(order: Partial<Order>): Promise<{ valid: boolean; errors: string[] }> {
        const errors: string[] = [];

        if (!order.customerId) {
            errors.push('Customer ID is required');
        } else if (!this.customers.has(order.customerId)) {
            errors.push('Customer not found');
        }

        if (!order.items || order.items.length === 0) {
            errors.push('Order must have at least one item');
        } else {
            order.items.forEach((item, index) => {
                if (item.quantity <= 0) {
                    errors.push(`Item ${index + 1}: Quantity must be positive`);
                }
                if (item.price < 0) {
                    errors.push(`Item ${index + 1}: Price cannot be negative`);
                }
            });
        }

        return {
            valid: errors.length === 0,
            errors,
        };
    }

    async calculateShipping(order: Order): Promise<number> {
        const customer = this.customers.get(order.customerId);
        if (!customer) {
            return 0;
        }

        const baseRate = 5.99;
        const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

        let shippingCost = baseRate + (itemCount * 0.5);

        if (customer.tier === 'vip') {
            shippingCost = 0;
        } else if (customer.tier === 'premium') {
            shippingCost = shippingCost * 0.5;
        }

        if (order.totalAmount > 100) {
            shippingCost = Math.max(0, shippingCost - 2);
        }

        return Math.round(shippingCost * 100) / 100;
    }

    async getRecentOrders(limit: number): Promise<Order[]> {
        return Array.from(this.orders.values())
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
            .slice(0, limit);
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async cleanup(): Promise<void> {
        this.orders.clear();
        this.processingQueue = [];
    }
}
