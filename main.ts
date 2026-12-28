let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(s.replace(/[a-z]/gi,c=>c<"a"?c.toLowerCase():c.toUpperCase()).replace(/\n*$/,"\n")))
