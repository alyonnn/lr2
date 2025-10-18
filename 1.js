function hasTwoCubeSums(n) {
    const pairs = {};
      const limit = Math.cbrt(n) | 0;
    
      for (let a = 1; a <= limit; a++) {
        for (let b = a + 1; b <= limit; b++) {
          const sum = a ** 3 + b ** 3;
          if (sum === n) {
            if (pairs[sum]) {
              const [pa, pb] = pairs[sum];
              if (!(pa === a && pb === b) && !(pa === b && pb === a)) {
                return true;
              }
            } else {
              pairs[sum] = [a, b];
            }
          }
        }
      }
      return false;
    }