export type CustomerType = 'individual' | 'business' | 'corporate';
export type VehicleType = 'car' | 'motorcycle' | 'truck' | 'van';
export type CoverageLevel = 'basic' | 'standard' | 'premium' | 'comprehensive';

export interface Driver {
    age: number;
    yearsLicensed: number;
    accidentsLast5Years: number;
    trafficViolationsLast3Years: number;
    completedDefensiveDriving: boolean;
}

export interface Vehicle {
    type: VehicleType;
    year: number;
    value: number;
    mileagePerYear: number;
    hasAntiTheft: boolean;
    hasGPS: boolean;
    safetyRating: number;
}

export interface Policy {
    customerType: CustomerType;
    coverageLevel: CoverageLevel;
    deductible: number;
    drivers: Driver[];
    vehicles: Vehicle[];
    yearsWithCompany: number;
    bundledWithHome: boolean;
    paymentFrequency: 'monthly' | 'quarterly' | 'annual';
    region: string;
}

export interface PremiumBreakdown {
    basePremium: number;
    driverSurcharges: number;
    vehicleAdjustments: number;
    coverageMultiplier: number;
    discounts: number;
    regionalAdjustment: number;
    finalPremium: number;
    monthlyPayment: number;
}

const BASE_RATES: Record<VehicleType, number> = {
    car: 800,
    motorcycle: 600,
    truck: 1200,
    van: 1000,
};

const COVERAGE_MULTIPLIERS: Record<CoverageLevel, number> = {
    basic: 1.0,
    standard: 1.35,
    premium: 1.75,
    comprehensive: 2.2,
};

const REGIONAL_FACTORS: Record<string, number> = {
    'urban-high': 1.4,
    'urban-medium': 1.2,
    'suburban': 1.0,
    'rural': 0.85,
};

export function calculatePremium(policy: Policy): PremiumBreakdown {
    let basePremium = 0;
    let driverSurcharges = 0;
    let vehicleAdjustments = 0;
    let discounts = 0;

    for (const vehicle of policy.vehicles) {
        basePremium += BASE_RATES[vehicle.type];

        const vehicleAge = new Date().getFullYear() - vehicle.year;
        if (vehicleAge <= 2) {
            vehicleAdjustments += 150;
        } else if (vehicleAge >= 10) {
            vehicleAdjustments -= 100;
        }

        if (vehicle.value > 50000) {
            vehicleAdjustments += (vehicle.value - 50000) * 0.002;
        }

        if (vehicle.mileagePerYear > 15000) {
            vehicleAdjustments += (vehicle.mileagePerYear - 15000) * 0.01;
        } else if (vehicle.mileagePerYear < 7500) {
            discounts += 50;
        }

        if (vehicle.hasAntiTheft) {
            discounts += 75;
        }
        if (vehicle.hasGPS) {
            discounts += 50;
        }

        if (vehicle.safetyRating >= 4) {
            discounts += 100;
        } else if (vehicle.safetyRating <= 2) {
            vehicleAdjustments += 150;
        }
    }

    for (const driver of policy.drivers) {
        if (driver.age < 25) {
            driverSurcharges += 400;
            if (driver.age < 21) {
                driverSurcharges += 200;
            }
        } else if (driver.age >= 65) {
            driverSurcharges += 150;
        }

        if (driver.yearsLicensed < 3) {
            driverSurcharges += 300;
        }

        driverSurcharges += driver.accidentsLast5Years * 350;

        driverSurcharges += driver.trafficViolationsLast3Years * 150;

        if (driver.completedDefensiveDriving) {
            discounts += 75;
        }
    }

    const coverageMultiplier = COVERAGE_MULTIPLIERS[policy.coverageLevel];

    if (policy.customerType === 'business') {
        basePremium *= 1.15;
    } else if (policy.customerType === 'corporate') {
        basePremium *= 1.25;
        if (policy.vehicles.length >= 5) {
            discounts += basePremium * 0.1;
        }
    }

    if (policy.yearsWithCompany >= 5) {
        discounts += basePremium * 0.05;
    }
    if (policy.yearsWithCompany >= 10) {
        discounts += basePremium * 0.05;
    }

    if (policy.bundledWithHome) {
        discounts += basePremium * 0.08;
    }

    if (policy.paymentFrequency === 'annual') {
        discounts += basePremium * 0.03;
    }

    const deductibleDiscount = Math.min(policy.deductible / 100, 200);
    discounts += deductibleDiscount;

    const regionalFactor = REGIONAL_FACTORS[policy.region] || 1.0;
    const regionalAdjustment = basePremium * (regionalFactor - 1);

    const subtotal = basePremium + driverSurcharges + vehicleAdjustments + regionalAdjustment;
    const afterCoverage = subtotal * coverageMultiplier;
    const finalPremium = Math.max(afterCoverage - discounts, basePremium * 0.5);

    let monthlyPayment: number;
    switch (policy.paymentFrequency) {
        case 'monthly':
            monthlyPayment = finalPremium / 12 * 1.02;
            break;
        case 'quarterly':
            monthlyPayment = finalPremium / 12 * 1.01;
            break;
        case 'annual':
            monthlyPayment = finalPremium / 12;
            break;
    }

    return {
        basePremium: Math.round(basePremium * 100) / 100,
        driverSurcharges: Math.round(driverSurcharges * 100) / 100,
        vehicleAdjustments: Math.round(vehicleAdjustments * 100) / 100,
        coverageMultiplier,
        discounts: Math.round(discounts * 100) / 100,
        regionalAdjustment: Math.round(regionalAdjustment * 100) / 100,
        finalPremium: Math.round(finalPremium * 100) / 100,
        monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    };
}

export function validatePolicy(policy: Policy): string[] {
    const errors: string[] = [];

    if (policy.drivers.length === 0) {
        errors.push('At least one driver is required');
    }
    if (policy.vehicles.length === 0) {
        errors.push('At least one vehicle is required');
    }

    for (let i = 0; i < policy.drivers.length; i++) {
        const driver = policy.drivers[i];
        if (driver.age < 16) {
            errors.push(`Driver ${i + 1}: Must be at least 16 years old`);
        }
        if (driver.yearsLicensed > driver.age - 16) {
            errors.push(`Driver ${i + 1}: Years licensed cannot exceed age minus 16`);
        }
    }

    for (let i = 0; i < policy.vehicles.length; i++) {
        const vehicle = policy.vehicles[i];
        const currentYear = new Date().getFullYear();
        if (vehicle.year < 1900 || vehicle.year > currentYear + 1) {
            errors.push(`Vehicle ${i + 1}: Invalid year`);
        }
        if (vehicle.value <= 0) {
            errors.push(`Vehicle ${i + 1}: Value must be positive`);
        }
        if (vehicle.safetyRating < 1 || vehicle.safetyRating > 5) {
            errors.push(`Vehicle ${i + 1}: Safety rating must be between 1 and 5`);
        }
    }

    if (policy.deductible < 0) {
        errors.push('Deductible cannot be negative');
    }

    if (policy.customerType === 'individual' && policy.vehicles.length > 5) {
        errors.push('Individual customers cannot have more than 5 vehicles');
    }

    return errors;
}

export function getAvailableCoverageLevels(policy: Policy): CoverageLevel[] {
    const levels: CoverageLevel[] = ['basic', 'standard', 'premium', 'comprehensive'];

    const hasHighValueVehicle = policy.vehicles.some(v => v.value > 100000);
    if (hasHighValueVehicle) {
        return levels.filter(l => l !== 'basic');
    }

    const hasYoungDriver = policy.drivers.some(d => d.age < 21);
    if (hasYoungDriver && policy.customerType === 'individual') {
        return levels.filter(l => l !== 'comprehensive');
    }

    return levels;
}

export function estimateClaimRisk(policy: Policy): 'low' | 'medium' | 'high' | 'very-high' {
    let riskScore = 0;

    for (const driver of policy.drivers) {
        if (driver.age < 25) riskScore += 2;
        if (driver.accidentsLast5Years > 0) riskScore += driver.accidentsLast5Years * 3;
        if (driver.trafficViolationsLast3Years > 2) riskScore += 2;
        if (driver.yearsLicensed < 2) riskScore += 2;
    }

    for (const vehicle of policy.vehicles) {
        if (vehicle.type === 'motorcycle') riskScore += 2;
        if (vehicle.mileagePerYear > 20000) riskScore += 1;
        if (vehicle.safetyRating <= 2) riskScore += 1;
    }

    if (policy.region === 'urban-high') riskScore += 2;

    if (riskScore <= 3) return 'low';
    if (riskScore <= 6) return 'medium';
    if (riskScore <= 10) return 'high';
    return 'very-high';
}
