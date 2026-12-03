export interface Repository {
 id:number; name:string; full_name:string; description:string|null; html_url:string;
 stargazers_count:number; forks_count:number; open_issues_count:number; watchers_count:number;
 language:string|null; updated_at:string; created_at:string;
 owner:{login:string;avatar_url:string;html_url:string};
}
export interface SearchResponse { total_count:number; items:Repository[]; }