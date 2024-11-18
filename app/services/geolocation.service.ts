import { Accuracy, getCurrentLocation, enableLocationRequest } from '@nativescript/geolocation';

export async function initializeGeolocation() {
    const enabled = await enableLocationRequest();
    return enabled;
}

export async function getLocation() {
    try {
        const location = await getCurrentLocation({
            desiredAccuracy: Accuracy.high,
            maximumAge: 5000,
            timeout: 10000
        });
        return location;
    } catch (error) {
        console.error('Error getting location:', error);
        return null;
    }
}