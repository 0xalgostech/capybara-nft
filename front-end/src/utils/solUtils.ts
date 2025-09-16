import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { dasApi } from "@metaplex-foundation/digital-asset-standard-api";
import { das } from "@metaplex-foundation/mpl-core-das";
import { publicKey } from "@metaplex-foundation/umi";

import { PublicKey } from "@solana/web3.js";
import { config } from "../config/config";
import axios from "axios";
import bs58 from "bs58";
import { getProvider } from "../phantomUtils";

export const provider = getProvider()

export type BlessingType = '10%' | '20%' | '30%' | '40%' | '50%' | '75%' | '100%' | 'FreeMint';

export interface BlessingDistribution {
    type: BlessingType;
    total: number;
}
export const BLESSING_DISTRIBUTION: BlessingDistribution[] = [
    { type: '10%', total: 6666 },
    { type: '20%', total: 3333 },
    { type: '30%', total: 2500 },
    { type: '40%', total: 1667 },
    { type: '50%', total: 1250 },
    { type: '75%', total: 750 },
    { type: '100%', total: 417 },
    { type: 'FreeMint', total: 83 },
];

export const TOTAL_BLESSING_COUNT = 16666

export const getProPassList = async (
    ownerAddress: PublicKey,
    collection: PublicKey
) => {
    try {
        const response = await fetch(config.SOLANA_RPC, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                jsonrpc: "2.0",
                id: "json",
                method: "searchAssets",
                params: {
                    ownerAddress: ownerAddress.toBase58(),
                    grouping: ["collection", collection.toBase58()],
                    tokenType: "compressedNft",
                },
            }),
        });
        const { result } = await response.json();
        return result.items.filter((e: any) => e.burnt == false);
    } catch (error) {
        return [];
    }
};

export const getCollectionInfo = async (collection: PublicKey) => {
    const umi = createUmi(config.SOLANA_RPC).use(dasApi());
    const collectionId = publicKey(collection.toBase58());
    const collectionInfo = await das.getCollection(umi, collectionId);
    return collectionInfo;
};

export const getBlessingNftMintTransaction = async (
    address: PublicKey,
    propass: PublicKey
) => {
    try {
        console.log("blessingNftMint", propass.toString(), propass.toBase58());
        const res = await axios.post(`${config.backendUrl}/blessingNftMint`, {
            propass: propass.toString(),
            address: address.toString(),
        });
        if (res.status == 200) {
            return res.data;
        } else {
            console.log(res.data.error);
        }
    } catch (error) {
        console.log(error);
    }
    return null;
};


export const getBlessingNftDistribution = async () => {
    try {
        const res = await axios.get(`${config.backendUrl}/blessingNftDistribution`);
        if (res.status == 200) {
            return res.data.distributionArray;
        } else {
            console.log(res.data.error);
        }
    } catch (error) {
        console.log(error);
    }
    return null;
};



