'use server';
import {isAdmin} from '@/lib/commerce/admin';
import {saveRecord,convertRecord,snapshot} from '@/lib/os/store';
import {discover} from '@/lib/os/discovery';
import type {RecordInput} from '@/lib/os/model';
async function authorized(){if(!await isAdmin())throw new Error('Please sign in to HUME admin again.');}
export async function persist(input:RecordInput){await authorized();await saveRecord(input);return snapshot();}
export async function convert(id:string){await authorized();await convertRecord(id);return snapshot();}
export async function findOpenings(input:unknown){await authorized();return discover(input);}

export async function importCustomerCsv(raw:string){await authorized();const {customerImport}=await import('@/lib/os/import');const {importCustomers}=await import('@/lib/os/store');const inserted=await importCustomers(customerImport(raw));return {data:await snapshot(),inserted};}

export async function aiOutreach(input:RecordInput){await authorized();const {generateOutreach}=await import('@/lib/os/ai');return generateOutreach(input);}

export async function importAgentPacket(raw:string){await authorized();const {parseResearchPacket}=await import('@/lib/os/agents');const {importResearch}=await import('@/lib/os/store');const run=await importResearch(parseResearchPacket(raw));return {data:await snapshot(),run};}
export async function loadSearchConsole(){await authorized();const {searchConsoleReport}=await import('@/lib/os/search-console');return searchConsoleReport();}
