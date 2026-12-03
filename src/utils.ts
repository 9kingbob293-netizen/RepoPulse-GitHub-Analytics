export function compactNumber(value:number):string{return new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}).format(value);}
export function relativeDate(date:string):string{
 const days=Math.max(0,Math.floor((Date.now()-new Date(date).getTime())/86400000));
 if(days===0)return "today"; if(days===1)return "yesterday"; if(days<30)return `${days} days ago`;
 if(days<365)return `${Math.floor(days/30)} months ago`; return `${Math.floor(days/365)} years ago`;
}
export function languageBreakdown<T extends {language:string|null}>(items:T[]){
 const counts=new Map<string,number>(); items.forEach(item=>{if(item.language)counts.set(item.language,(counts.get(item.language)??0)+1);});
 return [...counts.entries()].map(([name,value])=>({name,value})).sort((a,b)=>b.value-a.value).slice(0,6);
}