const names=['portfolio','DoubleG-Website','Whisper-Project','AI-Game-Studio','You-Asked-For-This'];
export const config={path:'/api/activity'};
export default async function activity(req){
  if(req.method!=='GET')return new Response(null,{status:405});
  const results=await Promise.allSettled(names.map(async name=>{
    const res=await fetch('https://api.github.com/repos/ThacG/'+name+'/commits?per_page=1',{headers:{'User-Agent':'thac-fyi'},signal:AbortSignal.timeout(4500)});
    if(!res.ok)throw new Error('Unavailable');
    const [entry]=await res.json();
    return {name,sha:entry.sha,date:entry.commit.committer.date};
  }));
  const data=results.filter(r=>r.status==='fulfilled').map(r=>r.value).sort((a,b)=>b.date.localeCompare(a.date));
  return Response.json(data,{headers:{'Netlify-CDN-Cache-Control':data.length?'public, max-age=1800, stale-while-revalidate=86400':'public, max-age=60','Cache-Control':'public, max-age=60'}});
}
