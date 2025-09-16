import * as anchor from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import { connection, globalAccountPda } from "../solana/setup";
import { getAsset, getAssetProof } from "../solana/dasApi";
import {
    decode,
    getAnchorProgram,
    getCollectionInfo,
    mapProof,
} from "../solana/solUtils";
import {
    BLESSING_DISTRIBUTION,
    blessingJsonUriPrefix,
    config,
    getBlessingType,
} from "../solana/solConfig";
import {
    MPL_BUBBLEGUM_PROGRAM_ID,
    SPL_ACCOUNT_COMPRESSION_PROGRAM_ID,
    SPL_NOOP_PROGRAM_ID,
} from "@metaplex-foundation/mpl-bubblegum";
import blessingRandomNumbers from "../solana/blessingArray.json";
import { MPL_CORE_PROGRAM_ID } from "@metaplex-foundation/mpl-core";
import { Request, Response } from "express";
import { bs58 } from "@coral-xyz/anchor/dist/cjs/utils/bytes";

const blessingNftMint = async (req: Request, res: Response) => {
    try {
        console.log("/blessingNftMint", req.body);
        const { address, propass }: {address: string, propass: string} = req.body;
        const payer = new PublicKey(address);
        const nftMint = anchor.web3.Keypair.generate();
        const payerWallet = {
            publicKey: payer,
            secretKey: nftMint.secretKey,
        };
        const program = getAnchorProgram(connection, payer);
        const treeAddress = config.proPassTreeAddress;
        const asset = await getAsset(propass);
        const proof = await getAssetProof(propass);
        const proofPathAsAccounts = mapProof(proof);
        const root = decode(proof.root);
        const dataHash = decode(asset.compression.data_hash);
        const creatorHash = decode(asset.compression.creator_hash);
        const nonce = new anchor.BN(asset.compression.leaf_id);
        const index = asset.compression.leaf_id;
        const collectionInfo = await getCollectionInfo(
            config.blessingCollection
        );
        const numMinted = collectionInfo.numMinted;
        const nftNumber = blessingRandomNumbers[numMinted];
        const blessingType = BLESSING_DISTRIBUTION[getBlessingType(nftNumber)];

        const blessingNftUri = `${blessingJsonUriPrefix}/${blessingType.id}.json`;
        // const blessingName = `Blessing ${blessingType.type}`;
        const blessingName = `Blessing`;
        console.log();
        const [treeAuthority, _bump2] =
            anchor.web3.PublicKey.findProgramAddressSync(
                [treeAddress.toBuffer()],
                new anchor.web3.PublicKey(MPL_BUBBLEGUM_PROGRAM_ID)
            );
        let tx = await program.methods
            .mintBlessingNft(
                {
                    name: blessingName,
                    uri: blessingNftUri,
                    multiplier: new anchor.BN(blessingType.multiplier),
                },
                {
                    root: root,
                    dataHash: dataHash,
                    creatorHash: creatorHash,
                    nonce: nonce,
                    index: index,
                }
            )
            .accountsPartial({
                globalAccount: globalAccountPda,
                blessingCollection: config.blessingCollection,
                nftMint: nftMint.publicKey,
                payer: payer,
                mplCoreProgram: MPL_CORE_PROGRAM_ID,
                treeAuthority: treeAuthority,
                merkleTree: treeAddress,
                logWrapper: SPL_NOOP_PROGRAM_ID,
                compressionProgram: SPL_ACCOUNT_COMPRESSION_PROGRAM_ID,
                bubblegumProgram: MPL_BUBBLEGUM_PROGRAM_ID,
            })
            .remainingAccounts(proofPathAsAccounts)
            .signers([payerWallet, nftMint])
            .transaction();
        console.log("blessingminttransaction", tx);
        const latestBlockhash = await connection.getLatestBlockhash();
        tx.recentBlockhash = latestBlockhash.blockhash;
        tx.feePayer = payer;
        const rawTx = bs58.encode(tx.serialize({ requireAllSignatures: false, verifySignatures: false }))
        res.status(200).send({
            success: true,
			nftMint: bs58.encode(nftMint.secretKey),
			rawTx: rawTx,
            blessingType: getBlessingType(nftNumber)
        });
    } catch (err: any) {
        console.log("create error : ", err.message);
        res.status(500).send(err.message);
    }
};


const blessingNftDistribution = async (req: Request, res: Response) => {
    try {
        console.log("/blessingNftDistribution", req.body);
        const collectionInfo = await getCollectionInfo(config.blessingCollection)
        const numMinted = collectionInfo.numMinted
        const distributionArray = new Array<number>(BLESSING_DISTRIBUTION.length).fill(0)
        for (let index = 0; index < numMinted; index++) {
            distributionArray[getBlessingType(blessingRandomNumbers[index])] ++
        }
        res.status(200).send({
            success: true,
            distributionArray: distributionArray
        });
    } catch (err: any) {
        console.log("create error : ", err.message);
        res.status(500).send(err.message);
    }
}


export default {
	blessingNftMint,
    blessingNftDistribution
}