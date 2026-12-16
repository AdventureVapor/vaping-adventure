// Production candidate. Fail closed until explicit configuration.
const env = (key: string) => Deno.env.get(key) || "";
const origin = "https://adventurevapor.github.io";
Deno.serve(async (req: Request) => {
  const headers = {"Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods":"POST, OPTIONS", "Access-Control-Allow-Headers":"content-type, apikey", "Cache-Control":"no-store", "Content-Type":"application/json"};
  const result = (status: number, code: string) => new Response(JSON.stringify({code}), {status, headers});
  if (req.headers.get("origin") !== origin) return result(403,"forbidden");
  if (req.method === "OPTIONS") return new Response(null,{status:204,headers});
  if (req.method !== "POST") return result(405,"method");
  // Explicit fail-closed deployment gate.
  if(env("MVA_CONTACT_ENABLED")!=="true")return result(503,"unavailable");
  if(!env("MVA_CONTACT_PUBLIC_KEY")||req.headers.get("apikey")!==env("MVA_CONTACT_PUBLIC_KEY"))return result(403,"forbidden");
  const secret=env("TURNSTILE_SECRET_KEY").trim();
  if (!secret) { console.warn("MVA contact: Turnstile configuration missing"); return result(503,"captcha_config_missing"); }
  try {
    if (!req.headers.get("content-type")?.startsWith("application/json") || !req.body) return result(400,"invalid");
    const reader=req.body.getReader(); let total=0; const chunks: Uint8Array[]=[];
    while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>24000){await reader.cancel();return result(413,"too_large");}chunks.push(value);}
    const bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
    const body=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
    const {name="",email,subject,message,token}=body;
    if(typeof email==="string"&&email.toLowerCase().endsWith("@example.invalid"))return result(400,"invalid");
    if(typeof name!=="string"||name.length>100||typeof email!=="string"||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof subject!=="string"||!subject.trim()||subject.length>150||/[\r\n]/.test(subject)||typeof message!=="string"||!message.trim()||message.length>4000||typeof token!=="string"||!token||token.length>2048)return result(400,"invalid");
    const check=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({secret,response:token}),signal:AbortSignal.timeout(8000)});
    const verification=await check.json().catch(()=>null);
    if(!check.ok||verification?.success!==true){
      const allowed=["missing-input-secret","invalid-input-secret","missing-input-response","invalid-input-response","bad-request","timeout-or-duplicate","internal-error"];
      const codes=Array.isArray(verification?.["error-codes"])?verification["error-codes"].filter((c: string)=>allowed.includes(c)):[];
      console.warn("MVA contact: Siteverify HTTP",check.status,"codes",codes.join(",")||"unknown");
      return result(check.ok?400:503,"captcha_"+(codes[0]||"http_"+check.status));
    }
    if(verification.success!==true||verification.hostname!=="adventurevapor.github.io"||verification.action!=="mva_contact")return result(400,"captcha");
    const dbUrl=env("SUPABASE_URL"), role=env("SUPABASE_SERVICE_ROLE_KEY");
    if(!dbUrl||!role)return result(503,"database_config_missing");
    const quota=await fetch(dbUrl+"/rest/v1/rpc/mva_contact_take_quota",{method:"POST",headers:{apikey:role,Authorization:"Bearer "+role,"Content-Type":"application/json"},body:"{}",signal:AbortSignal.timeout(5000)});
    if(!quota.ok){console.warn("MVA contact: Quota HTTP",quota.status);return result(503,"quota_unavailable");}
    if(await quota.json()!==true)return result(429,"rate_limited");
    const saved=await fetch(dbUrl+"/rest/v1/mva_contact_messages",{method:"POST",headers:{apikey:role,Authorization:"Bearer "+role,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({name:name.trim(),email:email.trim(),subject:subject.trim(),message:message.trim()}),signal:AbortSignal.timeout(10000)});
    if(!saved.ok)return result(502,"send_failed");
    return result(200,"accepted");
  } catch {console.warn("MVA contact: unexpected request failure");return result(503,"request_failed");}
});
