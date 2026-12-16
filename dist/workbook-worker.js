importScripts('xlsx.full.min.js');
self.onmessage = function(event){
  try{
    const bytes = XLSX.write(event.data,{type:'array',bookType:'xlsx',compression:true});
    self.postMessage(bytes,[bytes]);
  }catch(error){self.postMessage({error:error.message});}
};
