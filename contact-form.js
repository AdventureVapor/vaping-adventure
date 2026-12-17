"use strict";
const form=document.getElementById("contact"),status=document.getElementById("status"),button=form.querySelector("button");
form.addEventListener("submit",async event=>{
 event.preventDefault();if(button.disabled)return;
 const data=new FormData(form),token=data.get("cf-turnstile-response");
 if(!token){status.textContent="Bitte zuerst den Spamschutz abschließen.";return;}
 const body={name:String(data.get("name")||"").trim(),email:String(data.get("email")||"").trim(),subject:String(data.get("subject")||"").trim(),message:String(data.get("message")||"").trim(),token};
 button.disabled=true;status.textContent="Nachricht wird gesendet …";
 try{const response=await fetch("https://ujdygsdljidczyfkudox.supabase.co/functions/v1/mva-contact-inbox",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),cache:"no-store",signal:AbortSignal.timeout(30000)});const result=await response.json();if(response.ok&&result.code==="accepted"){form.reset();status.textContent="Deine Nachricht wurde erfolgreich übermittelt.";}else{status.textContent=response.status===429?"Zu viele Anfragen. Bitte später erneut versuchen.":response.status===503?"Das Kontaktformular ist momentan nicht verfügbar. Bitte nutze alternativ E-Mail.":"Die Nachricht konnte nicht bestätigt werden. Bitte prüfe deine Angaben und den Spamschutz.";}}catch{status.textContent="Übermittlung nicht bestätigt. Bitte prüfe deine Verbindung oder nutze E-Mail.";}finally{window.turnstile?.reset();button.disabled=false;}
});