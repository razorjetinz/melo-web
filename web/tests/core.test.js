import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mix,parseYouTube} from '../core.js';
const id='abcDEF12_-3';
test('accepts supported YouTube URL types',()=>{for (const url of ['https://youtu.be/'+id,'https://www.youtube.com/watch?v='+id+'&t=2','https://music.youtube.com/watch?v='+id,'https://youtube.com/shorts/'+id,'https://www.youtube-nocookie.com/embed/'+id])assert.equal(parseYouTube(url),id)});
test('rejects lookalikes, non-video URLs and invalid IDs',()=>{for(const url of ['https://youtube.com.evil.example/watch?v='+id,'https://evil.example/?v='+id,'javascript:alert(1)','https://youtube.com/playlist?list='+id,'https://www.youtube.com/watch?v=bad','https://user@youtube.com/watch?v='+id,'https://youtu.be/abcDEF12_-3%22'])assert.equal(parseYouTube(url),null)});
test('shuffle preserves all entries and original array',()=>{const input=[1,2,3,3,4,5];const snapshot=[...input];for(let i=0;i<40;i++)assert.deepEqual(mix(input).sort(),snapshot);assert.deepEqual(input,snapshot);assert.deepEqual(mix([]),[])});
import {parseLrc} from '../core.js';
test('timestamped lyrics parse fractions, duplicate stamps and sort',()=>{
 assert.deepEqual(parseLrc('[ar:Someone]\n[00:12.50]Second\n[00:01.5][00:04.25]First'),[{at:1.5,text:'First'},{at:4.25,text:'First'},{at:12.5,text:'Second'}])
});
