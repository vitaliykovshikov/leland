import test from 'node:test';
import assert from 'node:assert/strict';
import { readPlan, describeScene } from './scene-data.js';
import { terrainData } from './terrain.js';

const parcel=(points,id='a')=>({kind:'parcel',id,points});
const box=parcel([[0,0],[8,0],[8,8],[0,8]]);
const slope=[[0,0,100],[8,0,104],[8,8,112],[0,8,108],[4,4,106]];
const plan=(heights,objects=[])=>({version:1,w:20,h:20,objects,heights});
const survey=(rows,objects)=>terrainData(readPlan(JSON.stringify(plan(rows,objects))));

test('survey coordinates are metres in the centred frame, independent of model heights',()=>{
  const p=plan(slope,[box,{kind:'tree',id:'t',x:1,y:1,w:3,h:3,heightM:5}]);
  const original=structuredClone(p);
  const data=describeScene(p);
  assert.deepEqual(data.survey.points[0],{x:-10,y:-10,z:100});
  assert.equal(data.objects[1].heightM,5);
  assert.deepEqual(terrainData(data),survey([...slope].reverse(),[box]));
  assert.deepEqual(p,original);
  assert.equal(describeScene(plan([])).survey,undefined);
});

test('an interior check is independently predicted, with no extrapolation at hull corners',()=>{
  const result=survey(slope);
  assert.equal(result.faces.length,4);
  assert.equal(result.area,400);
  assert.equal(result.covered,64);
  assert.deepEqual(result.checks,[{observed:106,predicted:106,error:0}]);
  const changed=survey([...slope.slice(0,4),[4,4,105.25]]);
  assert.deepEqual(changed.checks,[{observed:105.25,predicted:106,error:.75}]);
});

test('separate contours do not bridge a gap, hidden or malformed parcels stay empty',()=>{
  const second=parcel([[10,0],[18,0],[18,8],[10,8]],'b');
  const rows=[...slope,[9,3,220],[10,4,110],[17,6,110]];
  const r=survey(rows,[box,second]);
  assert.equal(r.area,128);
  assert.equal(r.covered,64);
  assert.equal(r.high,112);
  assert.equal(r.skipped,1);
  assert.equal(survey(rows,[{...box,hidden:true}]).marks.length,0);
  assert.equal(survey(rows,[parcel([[0,0],[8,8],[0,8],[8,0]])]).covered,0);
});

test('a concave notch is not covered by a triangle with all three vertices inside',()=>{
  const notch=parcel([[0,0],[8,0],[8,8],[5,8],[5,5],[4,5],[4,8],[0,8]]);
  assert.equal(survey([[1,7,1],[7,7,2],[4,1,3]],[notch]).covered,0);
});

test('too few, collinear, skinny and distant samples do not create a surface',()=>{
  for(const rows of [slope.slice(0,2),[[1,1,0],[2,2,1],[3,3,2]],[[1,1,0],[2,2,1],[3,3.1,2]],
    [[0,0,0],[0,1,0],[18,0,0],[18,1,0]]])assert.equal(survey(rows).covered,0);
  const separated=survey([[0,0,0],[0,1,0],[1,1,0],[16,18,0],[18,16,0],[18,18,0]]);
  assert.equal(separated.covered,2.5);
});

test('duplicates count once, conflicting readings and invalid standalone surveys fail closed',()=>{
  assert.equal(survey([...slope,slope[0]]).marks.length,5);
  assert.equal(survey([...slope,[.0001,0,90]]).marks.length,4);
  for(const rows of [[[1,1,'200']],[[1,1,10001]],Array(513).fill(slope[0])]){
    assert.equal(survey(rows).marks.length,0);
  }
});
