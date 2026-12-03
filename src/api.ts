import type {Repository,SearchResponse} from "./types";
const BASE="https://api.github.com";
async function request<T>(path:string):Promise<T>{
 const response=await fetch(BASE+path,{headers:{Accept:"application/vnd.github+json"}});
 if(response.status===403||response.status===429) throw new Error("GitHub API rate limit reached. Please wait and retry.");
 if(!response.ok) throw new Error(`GitHub returned ${response.status}. Check your search and try again.`);
 return response.json() as Promise<T>;
}
export function searchRepositories(query:string,page=1):Promise<SearchResponse>{
 const params=new URLSearchParams({q:query,sort:"stars",order:"desc",per_page:"12",page:String(page)});
 return request<SearchResponse>(`/search/repositories?${params}`);
}
export function getRepository(fullName:string):Promise<Repository>{return request<Repository>(`/repos/${fullName}`);}