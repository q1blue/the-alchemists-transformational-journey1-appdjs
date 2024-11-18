import { Camera, requestPermissions } from '@nativescript/camera';

export async function initializeCamera() {
    const permission = await requestPermissions();
    return permission;
}

export async function takePicture() {
    try {
        const imageAsset = await Camera.takePicture({
            width: 1920,
            height: 1080,
            keepAspectRatio: true,
            saveToGallery: true
        });
        return imageAsset;
    } catch (error) {
        console.error('Error taking picture:', error);
        return null;
    }
}