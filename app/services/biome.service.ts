export interface BiomeData {
    name: string;
    type: string;
    elements: string[];
    creatures: string[];
    plants: string[];
    magicalProperties: string[];
}

export class BiomeService {
    private biomes: Map<string, BiomeData> = new Map();

    constructor() {
        this.initializeBiomes();
    }

    private initializeBiomes() {
        this.biomes.set('mystic-forest', {
            name: 'Mystic Forest',
            type: 'Woodland',
            elements: ['Earth', 'Air', 'Spirit'],
            creatures: ['Phoenix', 'Unicorn', 'Dryad'],
            plants: ['Moonflower', 'Starleaf', 'Whisperwood'],
            magicalProperties: ['Healing', 'Transformation', 'Wisdom']
        });

        this.biomes.set('crystal-caverns', {
            name: 'Crystal Caverns',
            type: 'Underground',
            elements: ['Earth', 'Crystal', 'Shadow'],
            creatures: ['Crystal Dragon', 'Echo Bat', 'Geode Golem'],
            plants: ['Crystal Moss', 'Luminous Fungi', 'Stone Flower'],
            magicalProperties: ['Clarity', 'Protection', 'Energy']
        });
    }

    getBiomeData(biomeName: string): BiomeData | undefined {
        return this.biomes.get(biomeName);
    }

    getLocalBiome(coordinates: { latitude: number; longitude: number }): BiomeData {
        // Calculate local biome based on real-world coordinates
        const biomeNames = Array.from(this.biomes.keys());
        const index = Math.floor(Math.abs(Math.sin(coordinates.latitude + coordinates.longitude) * biomeNames.length));
        return this.biomes.get(biomeNames[index]) || this.biomes.get('mystic-forest')!;
    }
}