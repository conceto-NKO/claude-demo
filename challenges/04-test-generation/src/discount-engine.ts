export interface CartItem {
    productId: string;
    name: string;
    category: string;
    originalPrice: number;
    quantity: number;
    weight?: number;
}

export interface Customer {
    id: string;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum';
    totalPurchases: number;
    accountAge: number;
    isFirstPurchase: boolean;
}

export interface DiscountCode {
    code: string;
    type: 'percentage' | 'fixed' | 'bogo' | 'shipping';
    value: number;
    minPurchase?: number;
    maxDiscount?: number;
    applicableCategories?: string[];
    excludedProducts?: string[];
    usageLimit?: number;
    usageCount: number;
    startDate: Date;
    endDate: Date;
    stackable: boolean;
}

export interface ShippingOption {
    method: 'standard' | 'express' | 'overnight';
    baseCost: number;
    costPerKg: number;
    freeThreshold?: number;
}

export interface DiscountResult {
    originalTotal: number;
    itemDiscounts: number;
    tierDiscount: number;
    codeDiscounts: number;
    firstPurchaseDiscount: number;
    bulkDiscount: number;
    shippingCost: number;
    shippingDiscount: number;
    finalTotal: number;
    appliedCodes: string[];
    savingsBreakdown: Record<string, number>;
}

const TIER_DISCOUNTS: Record<string, number> = {
    bronze: 0,
    silver: 0.03,
    gold: 0.07,
    platinum: 0.12,
};

const CATEGORY_PROMOTIONS: Record<string, number> = {
    electronics: 0.05,
    clothing: 0.1,
    clearance: 0.25,
};

export class DiscountEngine {
    calculateDiscount(
        items: CartItem[],
        customer: Customer,
        codes: DiscountCode[],
        shipping: ShippingOption
    ): DiscountResult {
        if (items.length === 0) {
            return this.emptyResult();
        }

        const originalTotal = this.calculateSubtotal(items);
        let runningTotal = originalTotal;

        const savingsBreakdown: Record<string, number> = {};
        const appliedCodes: string[] = [];

        const itemDiscounts = this.applyItemDiscounts(items);
        savingsBreakdown['categoryPromotions'] = itemDiscounts;
        runningTotal -= itemDiscounts;

        const bulkDiscount = this.calculateBulkDiscount(items, runningTotal);
        savingsBreakdown['bulkDiscount'] = bulkDiscount;
        runningTotal -= bulkDiscount;

        const tierDiscount = runningTotal * TIER_DISCOUNTS[customer.tier];
        savingsBreakdown['tierDiscount'] = tierDiscount;
        runningTotal -= tierDiscount;

        let firstPurchaseDiscount = 0;
        if (customer.isFirstPurchase) {
            firstPurchaseDiscount = Math.min(runningTotal * 0.1, 50);
            savingsBreakdown['firstPurchase'] = firstPurchaseDiscount;
            runningTotal -= firstPurchaseDiscount;
        }

        const validCodes = this.filterValidCodes(codes, originalTotal, items);
        const sortedCodes = this.sortCodesByValue(validCodes, runningTotal);

        let codeDiscounts = 0;
        let hasNonStackable = false;

        for (const code of sortedCodes) {
            if (hasNonStackable && !code.stackable) continue;
            if (!code.stackable) hasNonStackable = true;

            const discount = this.applyDiscountCode(code, items, runningTotal);
            if (discount > 0) {
                codeDiscounts += discount;
                runningTotal -= discount;
                appliedCodes.push(code.code);
                savingsBreakdown[`code_${code.code}`] = discount;
            }
        }

        const totalWeight = items.reduce((sum, item) => sum + (item.weight || 0.5) * item.quantity, 0);
        let shippingCost = shipping.baseCost + totalWeight * shipping.costPerKg;

        let shippingDiscount = 0;
        if (shipping.freeThreshold && originalTotal >= shipping.freeThreshold) {
            shippingDiscount = shippingCost;
            shippingCost = 0;
        }

        const shippingCode = validCodes.find(c => c.type === 'shipping' && appliedCodes.includes(c.code));
        if (shippingCode && shippingCost > 0) {
            const additionalShippingDiscount = Math.min(shippingCost, shippingCode.value);
            shippingDiscount += additionalShippingDiscount;
            shippingCost -= additionalShippingDiscount;
        }

        savingsBreakdown['shippingDiscount'] = shippingDiscount;

        const finalTotal = Math.max(runningTotal + shippingCost, 0);

        return {
            originalTotal: this.round(originalTotal),
            itemDiscounts: this.round(itemDiscounts),
            tierDiscount: this.round(tierDiscount),
            codeDiscounts: this.round(codeDiscounts),
            firstPurchaseDiscount: this.round(firstPurchaseDiscount),
            bulkDiscount: this.round(bulkDiscount),
            shippingCost: this.round(shippingCost),
            shippingDiscount: this.round(shippingDiscount),
            finalTotal: this.round(finalTotal),
            appliedCodes,
            savingsBreakdown: Object.fromEntries(
                Object.entries(savingsBreakdown).map(([k, v]) => [k, this.round(v)])
            ),
        };
    }

    private calculateSubtotal(items: CartItem[]): number {
        return items.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0);
    }

    private applyItemDiscounts(items: CartItem[]): number {
        let discount = 0;
        for (const item of items) {
            const categoryPromo = CATEGORY_PROMOTIONS[item.category];
            if (categoryPromo) {
                discount += item.originalPrice * item.quantity * categoryPromo;
            }
        }
        return discount;
    }

    private calculateBulkDiscount(items: CartItem[], currentTotal: number): number {
        const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

        if (totalQuantity >= 20) {
            return currentTotal * 0.15;
        } else if (totalQuantity >= 10) {
            return currentTotal * 0.08;
        } else if (totalQuantity >= 5) {
            return currentTotal * 0.03;
        }
        return 0;
    }

    private filterValidCodes(codes: DiscountCode[], total: number, items: CartItem[]): DiscountCode[] {
        const now = new Date();
        return codes.filter(code => {
            if (code.startDate > now || code.endDate < now) return false;
            if (code.usageLimit && code.usageCount >= code.usageLimit) return false;
            if (code.minPurchase && total < code.minPurchase) return false;

            if (code.applicableCategories && code.applicableCategories.length > 0) {
                const hasApplicableItem = items.some(item =>
                    code.applicableCategories!.includes(item.category)
                );
                if (!hasApplicableItem) return false;
            }

            return true;
        });
    }

    private sortCodesByValue(codes: DiscountCode[], total: number): DiscountCode[] {
        return [...codes].sort((a, b) => {
            const valueA = a.type === 'percentage' ? total * (a.value / 100) : a.value;
            const valueB = b.type === 'percentage' ? total * (b.value / 100) : b.value;
            return valueB - valueA;
        });
    }

    private applyDiscountCode(code: DiscountCode, items: CartItem[], currentTotal: number): number {
        let applicableTotal = currentTotal;

        if (code.applicableCategories && code.applicableCategories.length > 0) {
            applicableTotal = items
                .filter(item => code.applicableCategories!.includes(item.category))
                .reduce((sum, item) => sum + item.originalPrice * item.quantity, 0);
        }

        if (code.excludedProducts && code.excludedProducts.length > 0) {
            const excludedTotal = items
                .filter(item => code.excludedProducts!.includes(item.productId))
                .reduce((sum, item) => sum + item.originalPrice * item.quantity, 0);
            applicableTotal -= excludedTotal;
        }

        if (applicableTotal <= 0) return 0;

        let discount: number;
        switch (code.type) {
            case 'percentage':
                discount = applicableTotal * (code.value / 100);
                break;
            case 'fixed':
                discount = Math.min(code.value, applicableTotal);
                break;
            case 'bogo':
                discount = this.calculateBogoDiscount(items, code);
                break;
            case 'shipping':
                return 0;
            default:
                return 0;
        }

        if (code.maxDiscount) {
            discount = Math.min(discount, code.maxDiscount);
        }

        return discount;
    }

    private calculateBogoDiscount(items: CartItem[], code: DiscountCode): number {
        const applicableItems = code.applicableCategories
            ? items.filter(item => code.applicableCategories!.includes(item.category))
            : items;

        let discount = 0;
        for (const item of applicableItems) {
            const freeItems = Math.floor(item.quantity / 2);
            discount += freeItems * item.originalPrice;
        }
        return discount;
    }

    private round(value: number): number {
        return Math.round(value * 100) / 100;
    }

    private emptyResult(): DiscountResult {
        return {
            originalTotal: 0,
            itemDiscounts: 0,
            tierDiscount: 0,
            codeDiscounts: 0,
            firstPurchaseDiscount: 0,
            bulkDiscount: 0,
            shippingCost: 0,
            shippingDiscount: 0,
            finalTotal: 0,
            appliedCodes: [],
            savingsBreakdown: {},
        };
    }
}

export function validateDiscountCode(code: DiscountCode): string[] {
    const errors: string[] = [];

    if (!code.code || code.code.length < 3) {
        errors.push('Code must be at least 3 characters');
    }

    if (code.value <= 0) {
        errors.push('Discount value must be positive');
    }

    if (code.type === 'percentage' && code.value > 100) {
        errors.push('Percentage discount cannot exceed 100%');
    }

    if (code.startDate >= code.endDate) {
        errors.push('End date must be after start date');
    }

    if (code.minPurchase && code.minPurchase < 0) {
        errors.push('Minimum purchase cannot be negative');
    }

    if (code.maxDiscount && code.maxDiscount < 0) {
        errors.push('Maximum discount cannot be negative');
    }

    return errors;
}
