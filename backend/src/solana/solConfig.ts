import { PublicKey } from "@solana/web3.js";

const devmode = false
type BlessingType = '10%' | '20%' | '30%' | '40%' | '50%' | '75%' | '100%' | 'FreeMint';
type BlessingId = '10' | '20' | '30' | '40' | '50' | '75' | '100' | 'FreeMint';
type BlessingMultiplier = '10' | '20' | '30' | '40' | '50' | '75' | '100' | '1000';

interface BlessingDistribution {
    type: BlessingType;
    id: BlessingId;
    multiplier: BlessingMultiplier;
    total: number;
}


export const config = devmode ? {
    SOLANA_RPC: "https://devnet.helius-rpc.com/?api-key=d4079cbf-5910-429e-b9d0-d77d6c3bfe97",
    proPassCollection: new PublicKey("FqQ8pJYSVuYDqZY2rvMyNnQoQpyrdtPdoW9nAQ1gCyHf"),
    proPassTreeAddress: new PublicKey("6r2tL36z4VHsDdpYGucodahBSdjF3Dmdtc59RrhmkPfR"),
    blessingCollection: new PublicKey("GBg29f7Xtyac5M8gSxaC3iT9PXdrcKB96nfdW3e446cW"),
    programId: new PublicKey("G2xFxCAVr5ccAvxU6ry2kb98Rrh44YzW4b1vwZFGfqzT"),
} : {
    SOLANA_RPC: "https://mainnet.helius-rpc.com/?api-key=d4079cbf-5910-429e-b9d0-d77d6c3bfe97",
    proPassCollection: new PublicKey("FTuWM9G7e7iPPvSUn1yLtoQT9psBCeLWr3cn5uPNywaE"),
    proPassTreeAddress: new PublicKey("6DuegthmpENiQ79UzWAb62w7qYLqgKuhAxayBtC9Z6eW"),
    blessingCollection: new PublicKey("2hoGsGKK7sEqmd6mfuDEJhJgh279obebKUkXCfaCaUn1"),
    programId: new PublicKey("7dW8nM2KybHXX6RhKVwXZRC9uAksFgXMNmNivYd5qLgk"),
}

export const blessingJsonUriPrefix = "https://info.cosmiccapybaras.com/blessing-data"

export const BLESSING_DISTRIBUTION: BlessingDistribution[] = [
    { multiplier: '10', type: '10%',id: '10', total: 6666 },
    { multiplier: '20', type: '20%',id: '20', total: 3333 },
    { multiplier: '30', type: '30%',id: '30', total: 2500 },
    { multiplier: '40', type: '40%',id: '40', total: 1667 },
    { multiplier: '50', type: '50%',id: '50', total: 1250 },
    { multiplier: '75', type: '75%',id: '75', total: 750 },
    { multiplier: '100', type: '100%',id: '100', total: 417 },
    { multiplier: '1000', type: 'FreeMint',id: 'FreeMint', total: 83 },
];

export const getBlessingType = (num: number) => {
    let sum = 0
    for (let index = 0; index < BLESSING_DISTRIBUTION.length; index++) {
        const element = BLESSING_DISTRIBUTION[index];
        sum += element.total
        if(num <= sum){
            return index
        }
    }
    return 0
}

