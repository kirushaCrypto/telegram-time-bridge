import base from './vite.config.ts';
import {mergeConfig} from 'vite';
export default async (e: import("vite").ConfigEnv)=>mergeConfig(await base(e),{build:{rolldownOptions:{input:'demo.html'},outDir:'../verification/www',minify:false,reportCompressedSize:false}})
