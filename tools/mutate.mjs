/**
 * Breaks a module one small piece at a time and says which breaks its tests do not notice.
 *   node mutate.mjs <module.ts> <test.ts> [more tests] [--only=fnA,fnB] [--jobs=4] [--max=400]
 * Run it from the checkout's root. Never changes the module itself: each worker has its own copy of the folder's files beside it.
 * Exit 0 when every break is noticed, 1 with the list of missed ones.
 */
import fs from 'node:fs';import path from 'node:path';import {spawn} from 'node:child_process';import {createRequire} from 'node:module';
const ts=createRequire(path.resolve('package.json'))('typescript');
const opt=k=>process.argv.find(a=>a.startsWith(`--${k}=`))?.slice(k.length+3),[mod,...tests]=process.argv.slice(2).filter(a=>!a.startsWith('--'));
const src=fs.readFileSync(mod,'utf8'),sf=ts.createSourceFile(mod,src,ts.ScriptTarget.Latest,true),only=opt('only')?.split(','),M=[];
const K=ts.SyntaxKind,swap={[K.LessThanToken]:'<=',[K.LessThanEqualsToken]:'<',[K.GreaterThanToken]:'>=',[K.GreaterThanEqualsToken]:'>',[K.PlusToken]:'-',[K.MinusToken]:'+',[K.AsteriskToken]:'/',[K.SlashToken]:'*',[K.AmpersandAmpersandToken]:'||',[K.BarBarToken]:'&&',[K.EqualsEqualsEqualsToken]:'!==',[K.ExclamationEqualsEqualsToken]:'===',[K.QuestionQuestionToken]:'&&'};
const add=(n,to,fn,a=n.getStart(),b=n.getEnd())=>M.push({a,b,to,fn,line:sf.getLineAndCharacterOfPosition(a).line+1,was:src.slice(a,b).replace(/\s+/g,' ').slice(0,60)});
(function walk(n,fn){
  if(ts.isFunctionDeclaration(n)&&n.name)fn=n.name.text;else if(ts.isVariableDeclaration(n)&&n.initializer&&(ts.isArrowFunction(n.initializer)||ts.isFunctionExpression(n.initializer))&&n.parent.parent.parent===sf)fn=n.name.getText();
  if(ts.isTypeNode(n)||ts.isInterfaceDeclaration(n)||ts.isTypeAliasDeclaration(n)||ts.isImportDeclaration(n))return;
  if(ts.isBinaryExpression(n)&&swap[n.operatorToken.kind])add(n.operatorToken,swap[n.operatorToken.kind],fn);
  if(ts.isNumericLiteral(n)&&!ts.isPropertyAssignment(n.parent.parent??n))add(n,Number(n.text)===0?'1':`(${n.text}*1.25)`,fn);
  if(ts.isIfStatement(n)){add(n.expression,'false',fn);add(n.expression,'true',fn);}
  if(ts.isConditionalExpression(n)){add(n.condition,'false',fn);add(n.condition,'true',fn);}
  if(ts.isPrefixUnaryExpression(n)&&n.operator===K.ExclamationToken)add(n,n.operand.getText(),fn);
  if(ts.isPrefixUnaryExpression(n)&&n.operator===K.MinusToken&&!ts.isNumericLiteral(n.operand))add(n,n.operand.getText(),fn);
  if(ts.isPropertyAccessExpression(n)&&['min','max','floor','ceil','round','abs','sin','cos'].includes(n.name.text)&&n.expression.getText()==='Math')add(n,`Math.${{min:'max',max:'min',floor:'ceil',ceil:'floor',round:'floor',abs:'sign',sin:'cos',cos:'sin'}[n.name.text]}`,fn);
  if(ts.isExpressionStatement(n)&&ts.isCallExpression(n.expression))add(n,';',fn);
  if(ts.isContinueStatement(n)||ts.isBreakStatement(n)&&!ts.isCaseClause(n.parent))add(n,';',fn);
  ts.forEachChild(n,c=>walk(c,fn));
})(sf,'(top level)');
let list=M.filter(m=>!only||only.includes(m.fn));const max=Number(opt('max')??400);if(list.length>max)list=list.filter((_,i)=>Math.floor(i*max/list.length)!==Math.floor((i-1)*max/list.length));
const dir=path.dirname(mod),base=path.basename(mod,'.ts'),tag=`zz-mutant-${process.pid}`,made=new Set(),live=new Set(),stop=p=>{try{process.kill(-p.pid,'SIGKILL');}catch{}},clean=()=>{for(const p of live)stop(p);for(const f of made)fs.rmSync(f,{force:true});};
process.on('exit',clean);process.on('SIGINT',()=>process.exit(130));process.on('SIGTERM',()=>process.exit(143));
// `node --test` runs each file in a child of its own, which outlives it: stop the whole group, or a break that loops forever keeps a core busy.
const run=files=>new Promise(done=>{const p=spawn(process.execPath,['--import','tsx','--test',...files],{stdio:'ignore',detached:true}),t=setTimeout(()=>stop(p),20000);live.add(p);p.on('close',c=>{clearTimeout(t);live.delete(p);done(c===0);});});
const files=w=>{const m=path.join(dir,`${tag}-${w}.ts`),T=tests.map((t,i)=>{const f=path.join(path.dirname(t),`${tag}-${w}-${i}.test.ts`);const s=fs.readFileSync(t,'utf8'),re=new RegExp(`(['"\`][^'"\`\\n]*/)${base.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(\\.ts|\\.js)?(['"\`])`,'g');if(!re.test(s))throw Error(`${t} does not import ${base}`);made.add(f);fs.writeFileSync(f,s.replace(re,`$1${tag}-${w}$2$3`));return f;});made.add(m);return{m,T};};
const first=files(0);fs.writeFileSync(first.m,src);if(!await run(first.T)){console.log('The tests fail on the unbroken module.');process.exit(2);}
const missed=[];let next=0;
await Promise.all(Array.from({length:Number(opt('jobs')??4)},async(_,w)=>{const {m,T}=w?files(w):first;while(next<list.length){const x=list[next++];fs.writeFileSync(m,src.slice(0,x.a)+x.to+src.slice(x.b));if(await run(T))missed.push(x);}}));
const by={};for(const x of list)(by[x.fn]??=[0,0])[1]++;for(const x of missed)by[x.fn][0]++;
for(const x of missed.sort((p,q)=>p.a-q.a))console.log(`missed  ${mod}:${x.line}  ${x.fn}: \`${x.was}\` became \`${x.to}\``);
console.log(Object.entries(by).map(([f,[m,n]])=>`${f} ${n-m}/${n}`).join(', '));console.log(`${list.length-missed.length} of ${list.length} breaks noticed`);process.exitCode=missed.length?1:0;
