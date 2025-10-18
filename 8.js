function expandedForm(num) {
    return String(num)
      .split('')
      .map((d, i, arr) => d + '0'.repeat(arr.length - i - 1))
      .filter(n => n[0] !== '0')
      .join(' + ');
  }