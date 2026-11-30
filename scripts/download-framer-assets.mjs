import { mkdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Public image IDs and approved member names from PARPAL's Framer Team collection.
const members = [
  ['sergio-pardo','v5dlgsdeBHafJqWKFhnglIF4FOo'],
  ['alexis-marquez','5Oeor8Lr97UtKbLNlqKQOQEkC4'],
  ['laura-garcia','q2UHmbI7o7QVX9uDx2IaBmrGbQQ'],
  ['jesse-bersoza','HtshVhpcmFI1cahG0QA7uZeDNo'],
  ['kristopher-armstead','LyYPVSjcUj7nd7mo0reJ25EgF4'],
  ['diana-amaya','tlAOgpdVBWrSItwbVM0BkiSgsuI'],
  ['diego-borras','Mg5CFJYlwXPDrLKIc1V80VbxwM'],
  ['cesar-chavez','8rTG6FgLkq0xLCr1tsoKaFYUJg'],
  ['adrian-corral','ZIEWN7HeSUNf2CyOKLCaj2bDw0'],
  ['ricardo-corral','2Iwu9QAN9g8jxS3MYHXTw9uf7U'],
  ['kolean-waits','VdeZ5lMPgsGamijChHJvfKdeiY'],
  ['arcenia-corral','zxgfj8z1vpSpaRVKlIpFGoFZO20'],
  ['jennifer-flores','9gPMJ9joIkkrR9VckFlo1VgzNUo'],
  ['jose-paez','qWmxv7Ia26xPONhO6F8gNwPYtjk'],
  ['sandra-charry','UwLXxMMvPxbkdXYUEwCqAEzJ5ZY'],
  ['sophie','WazVgi5DJeOt5ODXfnjLyLX7UuQ'],
  ['matthew-davis','65PLSyM9IUj41HS1gvVTeABGH7k'],
  ['george-gomez','xlguM4asQfh470UKPFOGnxi6Ho'],
  ['julieth-campbell','RJ96MevJ6azU0zcbKYkmNgf8Rk'],
  ['nick-butler','B54BpbkUGbv8O1tJngC85upJWU'],
  ['sammy-lopez','S4RwJCiazinlU8RdLGnliGPKzTk'],
  ['aider-vega','tJbqxvHX16wSFprPiiXZmkXX8VU'],
  ['camila-p','1in8P2O6o0CiQDrpK3Hgo49nDR0'],
  ['paula','FL1elBEJidEauyyGuNc29hBA'],
];

// Images referenced by the two approved Portfolio CMS entries in Framer.
const portfolio = [
  ['west-pyote-cover','sZsaEei8GhKLzg2t2SLAOBixFYI.jpg'],
  ['west-pyote-cover-small','sZsaEei8GhKLzg2t2SLAOBixFYI.jpg','scale-down-to=512'],
  ['west-pyote-banner','HFwfK4s20RRLM1JvGB7fVLsscuw.jpg'],
  ['west-pyote-01','XOoeahV3jX5CkM30k2V4VBU4s4.jpg'],
  ['west-pyote-02','VASmQBGtIfJzpjb1bpR9LPmfs.jpg'],
  ['west-pyote-03','QZkOgdAp95Mcu2BPwAjzDvGnBR0.jpg'],
  ['west-pyote-04','Po5v8LwEQHNqTPqWMT0sRsl7ME.jpg'],
  ['b4ltw-cover','19P1S3fR8MkMQo0OBwesxAKg.jpg'],
  ['b4ltw-cover-small','19P1S3fR8MkMQo0OBwesxAKg.jpg','scale-down-to=512'],
  ['b4ltw-01','FkI7PP2EvEd3ydTTHR2dCqMwck.jpg'],
  ['b4ltw-02','S2qNtCfglIlVMNzN9CUThSy1jL4.jpg'],
  ['b4ltw-03','oX6tUHONCHHmTOOPwZZGhLabwc.jpg'],
  ['b4ltw-04','bvRAHAEhJ7rH3ftvfVXCZCNAg.jpg'],
];

// Header images on the published Home and Team pages. Do not include template client logos.
const logos = [
  ['home-header-logo','JQ2whr2d31GgvEXpH1a62WZE82Q.svg'],
  ['team-header-logo','r2NYxUzmaSRrZ5juwdHHyfLeo.png'],
];

// White service icons from the approved Framer Services collection.
const services = [
  ['shutdown','yq9wd5lfmFbHYrq63l8f3SjoA.svg'],
  ['civil','HbiqHz28NPS0xpbk2e0evM4ho.svg'],
  ['mechanical','Sd80xlJ9crvAkHu8uPR3Q03U.svg'],
  ['engineering','DG3HK7L7SClIYDBfaSZOJWCWZQ.svg'],
];

const tasks = process.argv.slice(2);
const selected = tasks.length ? tasks : ['team','portfolio','logos'];
if (selected.some(task => !['team','portfolio','logos','services','all'].includes(task))) {
  throw new Error('Use: node scripts/download-framer-assets.mjs [team] [portfolio] [logos] [services] [all]');
}
const groups = [
  ['team', members.map(([name,id]) => [name, `${id}.png`, 640])],
  ['portfolio', portfolio.map(([name,id,width]) => [name, id, width ?? 1400])],
  ['logos', logos.map(([name,id]) => [name, id, null])],
  ['services', services.map(([name,id]) => [name, id, null])],
];

let downloaded = 0;
let total = 0;
for (const [group, items] of groups) {
  if (!selected.includes('all') && !selected.includes(group)) continue;
  const output = join('public','assets','images',group);
  await mkdir(output, { recursive: true });
  for (const [name, id, width] of items) {
    const file = join(output, `${name}.${id.split('.').at(-1)}`);
    try { if ((await stat(file)).size > 0) { console.log(`skip ${group}/${name}`); continue; } } catch {}
    const query = typeof width === 'string' ? width : width ? `width=${width}` : '';
    const url = `https://framerusercontent.com/images/${id}${query ? `?${query}` : ''}`;
    const response = await fetch(url);
    if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
      throw new Error(`${name}: HTTP ${response.status}, ${response.headers.get('content-type')}`);
    }
    const data = Buffer.from(await response.arrayBuffer());
    await writeFile(file, data);
    downloaded++;
    total += data.length;
    console.log(`${group}/${name}: ${Math.round(data.length / 1024)} KB`);
  }
}
console.log(`Downloaded ${downloaded} files, ${(total / 1024 / 1024).toFixed(1)} MB.`);
