import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { db } from "@/lib/db";
const allowed=["BACKLOG","READY","IN PROGRESS","REVIEW","BLOCKED","DONE"];
export async function PATCH(req:Request,{params}:{params:Promise<{id:string}>}){
 if(!(await isAuthenticated())) return NextResponse.json({error:"Unauthorized"},{status:401});
 const {id}=await params; const body=await req.json(); const status=String(body.status||"");
 if(!allowed.includes(status)) return NextResponse.json({error:"Invalid status"},{status:400});
 const sql=db(); const rows=await sql`UPDATE tasks SET status=${status}, evidence=${String(body.evidence||"")}, updated_at=NOW() WHERE id=${id} RETURNING project_id,title,status`;
 if(!rows.length) return NextResponse.json({error:"Task not found"},{status:404});
 const t:any=rows[0]; await sql`INSERT INTO activity(project_id,kind,message,details) VALUES(${t.project_id},'task',${'Task updated: '+t.title},${'Estado: '+t.status+(body.evidence?' · Evidencia: '+body.evidence:'')})`;
 return NextResponse.json({ok:true,task:t});
}
