function primeFactors(n){
    let res='',f=2;
    while(n>1){
      let c=0;
      while(n%f==0) n/=f,c++;
      if(c) res+=`(${f}${c>1?'**'+c:''})`;
      f++;
    }
    return res;
  }
  