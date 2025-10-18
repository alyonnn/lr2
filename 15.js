function howManyTimes(time1, time2) {
    const start = new Date(time1);
    const end = new Date(time2);
    let count = 0;
  
    let cur = new Date(start);
    cur.setSeconds(0, 0); 
    if (cur < start) cur.setMinutes(cur.getMinutes() + 1);
  
    while (cur < end) {
      const h = cur.getHours() % 12 || 12;
      const m = cur.getMinutes();
  
      if (m === 0) {
        const lastStrike = new Date(cur.getTime() + h * 1000);
        if (lastStrike > end) {
          count += Math.floor((end - cur) / 1000);
        } else {
          count += h;
        }
      } else if (m === 30) {
        if (cur < end) count += 1;
      }
  
      cur.setMinutes(cur.getMinutes() + 1);
    }
  
    return count;
  }
  