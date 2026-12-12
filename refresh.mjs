import {writeFile} from 'node:fs/promises'
import {fetchReleases} from './site/data.mjs'
await writeFile('snapshot.json',JSON.stringify(await fetchReleases(),null,2)+'\n')
