function wave(str){
    return [...str]
      .map((c, i) => c !== ' ' ? str.slice(0, i) + c.toUpperCase() + str.slice(i + 1) : null)
      .filter(Boolean);
  }
  