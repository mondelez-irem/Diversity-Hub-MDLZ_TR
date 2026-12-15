import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
mkdirSync(process.env.DEI_DATA_DIR || 'runtime',{recursive:true,mode:0o700});
export const db=new DatabaseSync((process.env.DEI_DATA_DIR||'runtime')+'/dei.sqlite');
db.exec(`PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS users(username TEXT PRIMARY KEY,name TEXT NOT NULL,role TEXT NOT NULL,salt TEXT NOT NULL,hash TEXT NOT NULL,temporary INTEGER NOT NULL DEFAULT 1); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,username TEXT NOT NULL,expires INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS articles(id TEXT PRIMARY KEY, payload TEXT NOT NULL); CREATE TABLE IF NOT EXISTS attempts(key TEXT PRIMARY KEY,n INTEGER NOT NULL,until INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS audit(ts TEXT,username TEXT,action TEXT,article TEXT);`);
export const hashPin=(pin,salt)=>scryptSync(pin,salt,64).toString('hex');
export function pinRecord(pin){const salt=randomBytes(24).toString('hex');return {salt,hash:hashPin(pin,salt)};}
export function checkPin(pin,u){if(!/^\d{6}$/.test(pin))return false;return timingSafeEqual(Buffer.from(hashPin(pin,u.salt),'hex'),Buffer.from(u.hash,'hex'));}
export const tokenHash=t=>createHash('sha256').update(t).digest('hex');
export const userView=u=>({username:u.username,name:u.name,role:u.role,temporary:!!u.temporary});
