import {test} from "node:test";
import assert from "node:assert/strict";
import {generateFromTemplates} from "../src/lib/templates.ts";
for (const model of ["gpt-image","gemini","midjourney","flux"]) {
  for(const style of [null,"Cinematic","Portrait","Product shot","Photorealistic","Anime / Illustration","Viral Instagram look"]) {
    test(model+" / "+(style || "auto"),()=>{
      const run=i=>generateFromTemplates("monsoon chai",style,model,i);
      const first=run(0);
      assert.equal(new Set(first.map(x=>x.prompt)).size,4);
      assert.deepEqual(first,run(0));
      const next=run(1);
      first.forEach(({prompt},i)=>{
        assert.match(prompt,/monsoon chai/);
        assert.notEqual(prompt,next[i].prompt);
        if(model==="midjourney") assert.match(next[i].prompt,/--ar 16:9 --style raw --v 6$/);
      });
    });
  }
}
