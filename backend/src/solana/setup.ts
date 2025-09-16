import { AnchorProvider, IdlAccounts, Program } from "@coral-xyz/anchor";
import { BlessingContract, IDL } from "./idl";
import { config } from "./solConfig";
import { Connection, PublicKey } from "@solana/web3.js";
import { MPL_BUBBLEGUM_PROGRAM_ID } from '@metaplex-foundation/mpl-bubblegum';
import { MPL_CORE_PROGRAM_ID } from "@metaplex-foundation/mpl-core";

export const connection = new Connection(config.SOLANA_RPC)
export const [globalAccountPda] = PublicKey.findProgramAddressSync(
    [Buffer.from("global-account")],
    config.programId
);

export const [tokenVaultPda] = PublicKey.findProgramAddressSync(
    [Buffer.from("token-vault")],
    config.programId
);
