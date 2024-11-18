import { Web3Provider } from '@nativescript/web3';

let web3: Web3Provider;

export function initializeWeb3() {
    web3 = new Web3Provider();
}

export async function connectWallet() {
    try {
        await web3.connect();
        return true;
    } catch (error) {
        console.error('Failed to connect wallet:', error);
        return false;
    }
}

export async function mintSpell(spellData: any) {
    try {
        const transaction = await web3.mintNFT(spellData);
        return transaction;
    } catch (error) {
        console.error('Failed to mint spell:', error);
        return null;
    }
}