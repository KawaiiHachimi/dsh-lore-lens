import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../dist/host/store.js';
import { SyncEngine } from '../dist/host/sync/engine.js';
import { inboxPage } from '../dist/shared/inbox.js';
import { parsePatch } from '../dist/shared/patch.js';
import { matchReviewQuote } from '../dist/shared/review-quote.js';

const raw = (path) => `diff --git a/${path} b/${path}\n--- a/${path}\n+++ b/${path}\n@@ -6,2 +20,2 @@\n-old_call();\n+new_call();\n keep();`;
test('review quotes resolve unique runs within the exact file and preserve deletion-side numbering', () => {
  const {files} = parsePatch([raw('a.c'), raw('b.c')].join('\n'));
  assert.deepEqual(matchReviewQuote('> +new_call();',files),[]);
  assert.deepEqual(matchReviewQuote('>> +new_call();',files),[]);
  assert.deepEqual(matchReviewQuote('> diff --git a/b.c b/b.c\n> @@ -6,2 +20,2 @@\n> -old_call();\n> +new_call();',files),[{path:'b.c',side:'old',line:6}]);
  assert.deepEqual(matchReviewQuote('> diff --git a/a.c b/a.c\n> +new_call();',files),[{path:'a.c',side:'new',line:20}]);
  assert.deepEqual(matchReviewQuote('> +something_else();',files),[]);
});

test('a saved child patch tracks its revised cover and replies to siblings across sync and restart', async () => {
  const dir=await mkdtemp(join(tmpdir(),'kp-series-'));
  let store=new Store({dataDir:dir});
  try {
    const patch=(id,v,i,total,title,parent) => ({id,list:'linux-pm',fromEmail:'sam@test',fromName:'Sam',date:100*v+i,
      baseSubject:title,subject:title,type:'patch',isPatch:true,isCover:i===0,patchIndex:i,patchTotal:total,
      patchVersion:v,references:parent?[parent]:[],inReplyTo:parent,source:'test'});
    const a=patch('cover2',2,0,2,'Power series'), b=patch('p2',2,1,2,'Prepare','cover2');
    const c=patch('cover3',3,0,3,'Power series'), d=patch('p3',3,2,3,'Test','cover3');
    const reply={...d,id:'review',subject:'Re: Test',isPatch:false,isCover:false,type:'discuss',fromName:'Pat',
      references:['cover3','p3'],inReplyTo:'p3',date:400,excerpt:'Please test on AMD.'};
    store.upsertSummaries([a,b]);store.setFavorite(b.id,true);
    store.upsertSummaries([c,d,reply,{...reply,id:'bot',date:600,isBot:true},
      {...reply,id:'noise',references:[],inReplyTo:undefined,date:900}],{pending:true});
    await store.flush();store.dispose();store=new Store({dataDir:dir});await store.ready();
    store.updateSettings({hideBots:true});
    const engine=new SyncEngine({store,registry:{}});
    for (const mode of ['topic','mail','patch']) {
      const page=inboxPage(await engine.listQuery({mode,readFilter:'favorite'}));
      assert.equal(page.rows.length,1);
      const {revision,reply:latest}=page.rows[0].activity;
      assert.deepEqual([revision.id,revision.compareFrom,revision.version],['cover3','cover2',3]);
      assert.equal(latest.id,'review');
    }
    assert.equal(store.isFavorite('cover3'),false);
    store.setFavorite(b.id,false);
    assert.equal((await engine.listQuery({readFilter:'favorite'})).items.length,0);
  } finally {store.dispose();await rm(dir,{recursive:true,force:true});}
});
