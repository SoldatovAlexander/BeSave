import { writeFileSync } from 'fs';
writeFileSync('env.json', JSON.stringify(process.env, null, 2));
