import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const read=path=>readFileSync(path,'utf8')
const {outputFiles}=await build({entryPoints:['scene.js'],bundle:true,minify:true,write:false,format:'iife'})
const code=outputFiles[0].text.replace('sky.png','data:image/png;base64,'+readFileSync('sky.png').toString('base64'))
writeFileSync('Skyswell.html',read('index.html').replace('<script type="module" src="scene.js"></script>',()=>'<script>'+code+'</script>\n<!--'+read('node_modules/three/LICENSE')+'-->'))
