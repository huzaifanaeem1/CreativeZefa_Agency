const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const sites = [
  { url: 'https://rezupro.vercel.app/', file: 'cover-rezupro.png' },
  { url: 'https://shoeway.vercel.app/', file: 'cover-shoeway.png' },
  { url: 'https://www.netcenter.com.sa/', file: 'cover-netcenter.png' },
  { url: 'https://evolve-fit.vercel.app/', file: 'cover-evolvefit.png' },
  { url: 'https://dynamic-scents.vercel.app/', file: 'cover-dynamicscents.png' },
  { url: 'https://nextjs-todo-list-cyan.vercel.app/', file: 'cover-taskflow.png' }
];

const outDir = 'D:\\CreativeZefaAgency\\public\\images\\portfolio';

for (const s of sites) {
  const target = path.join(outDir, s.file);
  const cmd = `"${chromePath}" --headless --disable-gpu --window-size=1280,800 "--screenshot=${target}" "${s.url}"`;
  console.log(`Capturing ${s.url} -> ${s.file}...`);
  try {
    execSync(cmd, { stdio: 'ignore', timeout: 30000 });
    if (fs.existsSync(target)) {
      const stat = fs.statSync(target);
      console.log(`Success: ${s.file} (${Math.round(stat.size / 1024)} KB)`);
    } else {
      console.log(`Failed to create ${s.file}`);
    }
  } catch (err) {
    console.error(`Error on ${s.url}:`, err.message);
  }
}
