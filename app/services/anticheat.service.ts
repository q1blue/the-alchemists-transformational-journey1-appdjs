import { Observable } from '@nativescript/core';
import { getLocation } from './geolocation.service';

export class AntiCheatService extends Observable {
    private lastKnownLocation: any;
    private lastActionTimestamp: number;
    private suspiciousActions: Map<string, number> = new Map();

    constructor() {
        super();
        this.lastActionTimestamp = Date.now();
        this.initializeMonitoring();
    }

    private initializeMonitoring() {
        setInterval(() => this.checkPlayerActivity(), 30000);
    }

    private async checkPlayerActivity() {
        const currentLocation = await getLocation();
        if (this.lastKnownLocation && currentLocation) {
            const distance = this.calculateDistance(
                this.lastKnownLocation.latitude,
                this.lastKnownLocation.longitude,
                currentLocation.latitude,
                currentLocation.longitude
            );
            
            if (distance > 100) { // More than 100 meters in 30 seconds
                this.flagSuspiciousActivity('speed_hack');
            }
        }
        this.lastKnownLocation = currentLocation;
    }

    private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
        const R = 6371e3; // Earth's radius in meters
        const φ1 = lat1 * Math.PI/180;
        const φ2 = lat2 * Math.PI/180;
        const Δφ = (lat2-lat1) * Math.PI/180;
        const Δλ = (lon2-lon1) * Math.PI/180;

        const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
                Math.cos(φ1) * Math.cos(φ2) *
                Math.sin(Δλ/2) * Math.sin(Δλ/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

        return R * c;
    }

    private flagSuspiciousActivity(type: string) {
        const count = (this.suspiciousActions.get(type) || 0) + 1;
        this.suspiciousActions.set(type, count);
        
        if (count >= 3) {
            this.notifyPropertyChange('cheatDetected', {
                type,
                count,
                timestamp: Date.now()
            });
        }
    }

    validateAction(action: string): boolean {
        const currentTime = Date.now();
        const timeDiff = currentTime - this.lastActionTimestamp;
        
        if (timeDiff < 100) { // Less than 100ms between actions
            this.flagSuspiciousActivity('rapid_actions');
            return false;
        }
        
        this.lastActionTimestamp = currentTime;
        return true;
    }
}