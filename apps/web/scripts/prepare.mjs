#!/usr/bin/env node
// Everything public/ needs before `next dev` or `next build`.
import { syncArt } from './sync-art.mjs';

const { count } = syncArt();
console.log(`prepare: ${count} hình và font đã sẵn trong public/`);
