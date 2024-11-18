import { NavigatedData, Page } from '@nativescript/core';
import { MainViewModel } from './main-view-model';

export function onNavigatingTo(args: NavigatedData) {
    const page = <Page>args.object;
    page.bindingContext = new MainViewModel();
}

export function onOpenJournal(args) {
    const page = args.object.page;
    page.frame.navigate('views/journal-view/journal-view');
}

export function onOpenTutorials(args) {
    const page = args.object.page;
    page.frame.navigate('views/tutorials-view/tutorials-view');
}

export function onShare(args) {
    const page = args.object.page;
    page.frame.navigate('views/share-view/share-view');
}

export function onOpenSettings(args) {
    const page = args.object.page;
    page.frame.navigate('views/settings-view/settings-view');
}