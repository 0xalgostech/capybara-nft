import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { dasApi } from "@metaplex-foundation/digital-asset-standard-api";
import { das } from "@metaplex-foundation/mpl-core-das";
import { publicKey } from "@metaplex-foundation/umi";

import { PublicKey, VersionedTransaction, Transaction, Connection, AccountMeta } from "@solana/web3.js";
import { config } from "./solConfig";
import axios from "axios";
import { AnchorProvider, Program } from "@coral-xyz/anchor";
import { IDL } from "./idl";
import { bs58 } from "@coral-xyz/anchor/dist/cjs/utils/bytes";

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
    return result.items;
  } catch (error) {
    return [];
  }
};

export const getCollectionInfo = async (collection: PublicKey) => {
  const umi = createUmi(config.SOLANA_RPC).use(dasApi());
  const collectionId = publicKey(collection.toBase58());
  const collectionInfo = await das.getCollection(umi, collectionId);
  return collectionInfo
};


export const getAnchorProgram = (connection: Connection, address: PublicKey) => {
  const anchorWallet = {
    publicKey: new PublicKey(address),
    signTransaction<T extends Transaction | VersionedTransaction>(
      transaction: T
    ): Promise<T> {
      return Promise.resolve(transaction);
    },
    signAllTransactions<T extends Transaction | VersionedTransaction>(
      transactions: T[]
    ): Promise<T[]> {
      return Promise.resolve(transactions);
    },
  };
  const provider = new AnchorProvider(connection, anchorWallet, {commitment: "confirmed"});
  const program = new Program(IDL, provider)
  return program
}


export function decode(stuff: string) {
  return bufferToArray(bs58.decode(stuff));
}
function bufferToArray(buffer: Buffer): number[] {
  const nums: number[] = [];
  for (let i = 0; i < buffer.length; i++) {
    nums.push(buffer[i]);
  }
  return nums;
}
export const mapProof = (assetProof: { proof: string[] }): AccountMeta[] => {
  if (!assetProof.proof || assetProof.proof.length === 0) {
    throw new Error('Proof is empty');
  }
  return assetProof.proof.map((node) => ({
    pubkey: new PublicKey(node),
    isSigner: false,
    isWritable: false,
  }));
};
