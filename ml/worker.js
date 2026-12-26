import {pipeline,env} from './transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.numThreads=1
env.backends.onnx.wasm.wasmPaths=new URL('./',self.location.href).href
let pipe
const cache=new Map()
self.onmessage=async({data:{texts,id}})=>{
 try{
 pipe??=await pipeline('feature-extraction','Xenova/paraphrase-multilingual-MiniLM-L12-v2',{device:'wasm',dtype:'q8',revision:'2c4055b12046f11709e9df2c122e59ffbdc2f900',progress_callback:p=>{if(p.status==='progress'&&p.file.includes('.onnx'))postMessage({id,progress:Math.round(p.progress)})}})
 const pending=[...new Set(texts.filter(x=>!cache.has(x)))]
 for(let i=0;i<pending.length;i+=3){
 let batch=pending.slice(i,i+3)
 let vs=(await pipe(batch,{pooling:'mean',normalize:true})).tolist()
 batch.forEach((s,j)=>cache.set(s,vs[j]))
 }
 postMessage({id,vectors:texts.map(t=>cache.get(t))})
 if(cache.size>240)cache.clear()
 }catch(e){postMessage({id,error:String(e)})}
}
