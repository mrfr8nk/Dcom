import { describe,it,expect } from 'vitest';
import { validFiles,mayRead,languageFor } from '@/features/snippy/domain';
describe('Snippy sharing access',()=>{
 it('never exposes a private snippet to an unrelated viewer',()=>{expect(mayRead({owner_id:'owner',visibility:'private',locked:false},'other',false,false)).toBe(false);});
 it('lets its owner and an authorized collaborator read private code',()=>{expect(mayRead({owner_id:'owner',visibility:'private',locked:false},'owner',false,false)).toBe(true);expect(mayRead({owner_id:'owner',visibility:'private',locked:false},'other',true,false)).toBe(true);});
 it('requires an unlock for password-protected public code',()=>{expect(mayRead({owner_id:'owner',visibility:'public',locked:true},null,false,false)).toBe(false);expect(mayRead({owner_id:'owner',visibility:'public',locked:true},null,false,true)).toBe(true);});
 it('allows an unlisted share but not an unrelated private share',()=>{expect(mayRead({owner_id:'owner',visibility:'unlisted',locked:false},null,false,false)).toBe(true);});
});
describe('Snippy file validation',()=>{
 it('rejects non-string content even if a direct caller bypasses the editor',()=>{expect(()=>validFiles(JSON.parse('[{"name":"index.js","language":"javascript","content":42}]'))).toThrow();});
 it('rejects traversal and duplicate file paths',()=>{expect(()=>validFiles([{name:'../secrets.js',language:'javascript',content:''}])).toThrow();expect(()=>validFiles([{name:'a.js',language:'javascript',content:''},{name:'a.js',language:'javascript',content:''}])).toThrow();});
 it('enforces 1 through 30 files',()=>{expect(()=>validFiles([])).toThrow();expect(()=>validFiles(Array.from({length:31},(_,i)=>({name:`${i}.js`,language:'javascript',content:''})))).toThrow();});
 it('detects language from a filename',()=>{expect(languageFor('main.py')).toBe('python');expect(languageFor('index.tsx')).toBe('typescript');});
});