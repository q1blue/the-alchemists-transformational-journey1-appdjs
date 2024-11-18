export interface ZodiacSign {
    name: string;
    element: string;
    planet: string;
    constellation: string;
    powers: string[];
}

export class ZodiacService {
    private zodiacSigns: Map<string, ZodiacSign> = new Map();

    constructor() {
        this.initializeZodiacSigns();
    }

    private initializeZodiacSigns() {
        this.zodiacSigns.set('aries', {
            name: 'Aries',
            element: 'Fire',
            planet: 'Mars',
            constellation: 'Ram',
            powers: ['Fire Magic', 'Leadership', 'Courage']
        });

        this.zodiacSigns.set('taurus', {
            name: 'Taurus',
            element: 'Earth',
            planet: 'Venus',
            constellation: 'Bull',
            powers: ['Earth Magic', 'Stability', 'Manifestation']
        });
    }

    calculateAstralPower(birthDate: Date): number {
        const zodiacPosition = birthDate.getMonth() * 30 + birthDate.getDate();
        return Math.sin(zodiacPosition) * 100;
    }

    getZodiacSign(birthDate: Date): ZodiacSign {
        const month = birthDate.getMonth();
        const day = birthDate.getDate();
        
        // Simplified zodiac calculation
        const signNames = Array.from(this.zodiacSigns.keys());
        const index = Math.floor((month * 30 + day) / 30.44);
        
        return this.zodiacSigns.get(signNames[index]) || this.zodiacSigns.get('aries')!;
    }
}