import { Application } from '@nativescript/core';
import { initializeCamera } from './services/camera.service';
import { initializeGeolocation } from './services/geolocation.service';

Application.on(Application.launchEvent, () => {
    initializeCamera();
    initializeGeolocation();
});

Application.run({ moduleName: 'app-root' });