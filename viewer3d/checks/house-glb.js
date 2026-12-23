// Original offline test asset built from Le Dacha's own facade and roof.
// Keep this generator (including GLTFExporter) out of the viewer bundle.
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { Group } from 'three';
import { parts } from '../parts.js';
import { house } from '../house.js';
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export async function sampleHouse(){
  const model=new Group();
  const shell=parts(),detail=parts();
  house(shell,0x34475b);
  const dark=0x25323b,stone=0x9b9e98,metal=0x69747b;
  // Stone base, end flashing, soffit battens and downpipe collars.
  for(const s of [-1,1]){
    for(let i=0;i<12;i++){
      detail.box(i%2?stone:0x939792,.494,.125,.024,-2.75+i*.5,.064,s*1.581);
    }
    for(let i=0;i<6;i++)detail.box(stone,.028,.125,.508,s*3.03,.064,(i-2.5)*.515);
    detail.box(dark,.075,.042,3.16,s*3.032,2.798,0);
    for(let j=0;j<24;j++)detail.box(0x414d54,.247,.04,.258,(j-11.5)*.255,2.583,s*1.695);
    for(const y of [.34,1.18,2.05])detail.cylinder(metal,.053,.042,-2.75,y,s*1.63);
  }
  // Drip edge, tension wires, louvres and the support brackets below the canopy.
  detail.box(dark,4,.062,.056,-.31,1.58,-2.407);
  for(const y of [.15,.57,1.06,1.27])detail.rod(metal,[-2.12,y,-2.33],[1.5,y,-2.33],.006);
  for(const x of [-2.12,-.32,1.5]){
    detail.box(metal,.13,.042,.13,x,.021,-2.33);
    detail.beam(dark,[x,1.2,-2.33],[x,1.55,-1.92],.04);
  }
  for(let j=0;j<6;j++)detail.box(0xb7c1c3,.202,.012,.022,2.38,1.13+j*.027,-1.641);
  // Additional steel flashing and clips on the flue side.
  for(const y of [2.48,3.62,4.7])detail.cylinder(dark,.102,.023,1.04,y,2.023);
  const walls=shell.build(),trim=detail.build();
  walls.name='House';
  trim.name='Metalwork and plinth';
  model.add(walls,trim);
  // A non-centred origin tests grounding and fitting at import.
  model.position.set(2,-.7,1);
  // The Three.js binary exporter uses the browser FileReader API.
  globalThis.FileReader??=class {
    async readAsArrayBuffer(blob){
      this.result=await blob.arrayBuffer();
      this.onloadend();
    }
  };
  return new GLTFExporter().parseAsync(model,{binary:true});
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  await writeFile(process.argv[2],new Uint8Array(await sampleHouse()));
}
