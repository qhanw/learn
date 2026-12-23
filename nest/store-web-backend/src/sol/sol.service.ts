import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { createSolanaRpc } from '@solana/web3.js';
import type { Signature } from '@solana/web3.js';
import {
  stringifyJsonWithBigints,
  // parseJsonWithBigInts,
} from '@solana/rpc-spec-types';
@Injectable()
export class SolService {
  async findAll() {
    return `This action returns all sol`;
  }

  async findOne(signature: Signature) {
    // Create an RPC client.
    const rpc = createSolanaRpc(
      'https://mainnet.helius-rpc.com/?api-key=9fa4cda4-2fba-4260-8853-c034d7051646',
    );

    try {
      // signature: 3CKkCwZb81JrPSzoArh6fYr9TwoKn21cMToJP88ZFaqwZRSt6MBFFTWAUjkt5ZyZMubJenE4VEzagzV12UJVVVEn
      // Send a request.
      const slot = await rpc
        .getTransaction(signature, {
          maxSupportedTransactionVersion: 0,
          commitment: 'confirmed',
          encoding: 'jsonParsed',
        })
        .send();

      return stringifyJsonWithBigints(slot);
    } catch (error) {
      throw new HttpException(
        `${error.name}: ${error.message}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
