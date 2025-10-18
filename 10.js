function bingo(ticket, win) {
    const miniWins = ticket.filter(([str, num]) => [...str].some(c => c.charCodeAt(0) === num)).length;
    return miniWins >= win ? 'Winner!' : 'Loser!';
  }
  