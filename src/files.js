const MAX_FILE=10*1024*1024, MAX_TEXT=80_000;
export async function extractTextFile(file){
 if(!file||file.size>MAX_FILE)throw Error('Select a file smaller than 10 MB.');
 const extension=file.name.toLowerCase().split('.').pop();let text='';
 if(extension==='txt')text=await file.text();
 else if(extension==='pdf'){
   const [{getDocument,GlobalWorkerOptions},{default:workerUrl}]=await Promise.all([import('pdfjs-dist'),import('pdfjs-dist/build/pdf.worker.min.mjs?url')]);
   GlobalWorkerOptions.workerSrc=workerUrl;
   const task=getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useSystemFonts:true});
   let pdf;
   try{pdf=await task.promise;if(pdf.numPages>20)throw Error('Please use a résumé of 20 pages or fewer.');let pages=[];for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i);const result=await p.getTextContent();let chunk='';for(const item of result.items){if(item.str!==undefined)chunk+=item.str+(item.hasEOL?'\n':' ');}pages.push(chunk);}text=pages.join('\n');}finally{await task.destroy();}
 }else if(extension==='docx'){
   const {unzipSync,strFromU8}=await import('fflate');const data=unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:f=>{if(f.name!=='word/document.xml')return false;if(f.originalSize>5_000_000)throw Error('The Word document is too large to extract.');return true;}});
   if(!data['word/document.xml'])throw Error('This is not a readable DOCX document.');
   const parsed=new DOMParser().parseFromString(strFromU8(data['word/document.xml']),'application/xml');
   if(parsed.getElementsByTagName('parsererror').length)throw Error('Word document could not be read.');
   const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
   text=Array.from(parsed.getElementsByTagNameNS(ns,'p')).map(p=>Array.from(p.getElementsByTagNameNS(ns,'t')).map(t=>t.textContent).join('')).join('\n');
 }else throw Error('Choose PDF, DOCX or TXT.');
 text=text.replace(/\u0000/g,'').trim();
 if(text.length<20)throw Error('No readable text found. Image-only/scanned PDFs need OCR first. Paste the résumé text instead.');
 if(text.length>MAX_TEXT)throw Error('The extracted text is too long. Use up to 80,000 characters.');
 return text;
}
