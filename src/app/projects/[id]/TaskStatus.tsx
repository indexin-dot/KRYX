"use client";
import {useState} from "react";
export default function TaskStatus({id,status,evidence}:{id:string,status:string,evidence:string}){
 const [value,setValue]=useState(status),[proof,setProof]=useState(evidence),[busy,setBusy]=useState(false),[msg,setMsg]=useState("");
 async function save(){setBusy(true);setMsg("");const r=await fetch("/api/tasks/"+encodeURIComponent(id),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:value,evidence:proof})});const d=await r.json();setMsg(r.ok?"Guardado":"Error al guardar");setBusy(false);if(r.ok)location.reload();}
 return <div className="task-editor"><select value={value} onChange={e=>setValue(e.target.value)}><option value="BACKLOG">Pendiente</option><option value="READY">Preparado</option><option value="IN PROGRESS">En curso</option><option value="REVIEW">En revisión</option><option value="BLOCKED">Bloqueado</option><option value="DONE">Completado</option></select><input value={proof} onChange={e=>setProof(e.target.value)} placeholder="Evidencia / enlace / commit"/><button onClick={save} disabled={busy}>{busy?"Guardando…":"Guardar"}</button>{msg&&<small>{msg}</small>}</div>
}
