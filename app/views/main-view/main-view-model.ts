import { Observable } from '@nativescript/core';
import { takePicture } from '../../services/camera.service';
import { getLocation } from '../../services/geolocation.service';
import { QuantumSimulation } from '../../services/quantum.service';
import { BiomeService } from '../../services/biome.service';
import { ZodiacService } from '../../services/zodiac.service';
import { AntiCheatService } from '../../services/anticheat.service';

export class MainViewModel extends Observable {
    private quantumSim: QuantumSimulation;
    private biomeService: BiomeService;
    private zodiacService: ZodiacService;
    private antiCheat: AntiCheatService;

    constructor() {
        super();
        this.quantumSim = new QuantumSimulation();
        this.biomeService = new BiomeService();
        this.zodiacService = new ZodiacService();
        this.antiCheat = new AntiCheatService();
        
        this.antiCheat.on('cheatDetected', (data) => {
            console.warn('Suspicious activity detected:', data);
        });
    }

    async capturePortal() {
        if (!this.antiCheat.validateAction('capture_portal')) {
            return;
        }

        const image = await takePicture();
        if (image) {
            const location = await getLocation();
            const quantumEffect = this.quantumSim.simulateQuantumEffect('portal');
            const localBiome = this.biomeService.getLocalBiome({
                latitude: location.latitude,
                longitude: location.longitude
            });

            const portalData = {
                image,
                location,
                quantumEffect,
                biome: localBiome,
                timestamp: new Date()
            };

            this.notifyPropertyChange('portalData', portalData);
        }
    }

    async checkLocation() {
        if (!this.antiCheat.validateAction('check_location')) {
            return;
        }

        const location = await getLocation();
        if (location) {
            const biome = this.biomeService.getLocalBiome({
                latitude: location.latitude,
                longitude: location.longitude
            });

            const zodiacPower = this.zodiacService.calculateAstralPower(new Date());
            const quantumState = this.quantumSim.simulateQuantumEffect('location');

            const locationData = {
                coordinates: location,
                biome,
                zodiacPower,
                quantumState
            };

            this.notifyPropertyChange('locationData', locationData);
        }
    }
}