/* tygar-lines.js: Tygar's lines, laid out as in lines.js. Only "Ey lad." is Dee's. Every other line is a suggestion */
const TYGL={
hello:[["Ey lad.","Short on coin, are we? I can *help* with that."]],
again:[["Ey lad. Back again?"],["I never forget a face. Or a number."]],
case:[["Go on, have a look. No touching till we've shook on it."],["Every coin's clean. I washed them myself."]],
loan:[["Pleasure, lad. I'll be seeing you.","Hahaha..."],["Spend it quick. It's already costing you."]],
swap:[["Fair swap. Fair enough for me, anyway."],["Nice, this. What's wrong with it?"]],
nothing:[["Suit yourself. I'm always under a lamp somewhere."],["No debts? What a sad way to live."]],
owe:[["You and me have business, lad. *Next boss.*"]],
late:[["The boss has been and gone, lad. So has my good mood.","The price just went *up*."]],
paid:[["Paid in full. I'm nearly disappointed."]],
gull:[["Don't feed him. He'll only want more."],["He does the collecting. I do the talking."],["He's not for sale. He found *me*."]],
bye:[["Mind how you go. No, really. Mind it."]]};
/* the second scene: you did not pay. hello runs from let down to furious, one drawing loop a line (the visit's ln) */
const TYGCL={
hello:[["Ey lad.","The boss has been and gone. And no money.","I'm not angry. I'm just disappointed.","No. Wait. *I'M ANGRY!*"]],
take:[["Empty your pockets. All of it."]],below:[["That's not enough. *Keep going.*"]],item:[["And I'll have *this* back."]],
gull:[["He's counting. Don't interrupt him."],["He bites. I taught him that."]],
end:[["You had nothing, lad. Now you've got less."]]};
