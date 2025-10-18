function ipv4Parser(ip, mask){
    let ipA = ip.split('.').map(Number), mA = mask.split('.').map(Number);
     return [
       ipA.map((v,i)=>v&mA[i]).join('.'),
       ipA.map((v,i)=>v&~mA[i]&255).join('.')
     ];
   }