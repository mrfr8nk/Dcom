export type SnippyFile = { name: string; language: string; content: string };
export type Snippet = { id: string; owner_id: string; title: string; description: string; visibility: string; locked: boolean; files: SnippyFile[]; tags: string[]; revision: number; views: number; copies: number; updated_at: string; created_at: string };
export function filesFrom(value: unknown): SnippyFile[] {
  if (!Array.isArray(value)) return [];
  return value.filter((f): f is SnippyFile => !!f && typeof f === 'object' && typeof f.name === 'string' && typeof f.language === 'string' && typeof f.content === 'string');
}
export function languageFor(name: string) {
  const map: Record<string,string> = { js:'javascript',jsx:'javascript',ts:'typescript',tsx:'typescript',py:'python',json:'json',html:'html',css:'css',md:'markdown',sql:'sql',sh:'shell',rs:'rust',go:'go',java:'java',cpp:'cpp',yml:'yaml',yaml:'yaml' };
  return map[name.split('.').pop()?.toLowerCase() ?? ''] ?? 'plaintext';
}
export function validFiles(files: SnippyFile[]) {
  if (files.length<1 || files.length>30) throw new Error('Use between 1 and 30 files.');
  const names=new Set<string>();
  for(const file of files) { if(!file||typeof file.name!=='string'||typeof file.language!=='string'||typeof file.content!=='string'||!/^[\w./ -]{1,120}$/.test(file.name) || file.name.includes('..') || file.name.startsWith('/') || names.has(file.name)) throw new Error('File names must be unique, safe relative paths.'); names.add(file.name); }
  if(new TextEncoder().encode(JSON.stringify(files)).length>1000000) throw new Error('Keep the snippet below 1 MB.');
  return files;
}
export function mayRead(s: { owner_id:string;visibility:string;locked:boolean },userId:string|null,collaborator:boolean,unlocked:boolean) { return userId===s.owner_id || collaborator || (s.visibility!=='private' && (!s.locked || unlocked)); }