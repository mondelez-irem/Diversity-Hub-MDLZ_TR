import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const ctx=vm.createContext({deskT:(a)=>a});
vm.runInContext(readFileSync('public/bulletin-data.js','utf8')+'\nlet deskItems=bulletinRepository;',ctx);
vm.runInContext(readFileSync('public/content2027.js','utf8').split('const v8days=')[0]+'\nglobalThis.seed=deskItems;',ctx);
export const seed=ctx.seed;
