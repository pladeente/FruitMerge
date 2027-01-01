/* lines.js: everything the characters met on the map say. LNS[who][when] = a list of lines, each a list of speech boxes. *stars* = red. The Scalper laughs at a box that starts Huehue, Spanna nods off at one that starts Zzz.
   The user edits these on the Dialogue tab of the icon audit page: node tools/talk/talk.js brings them in (it writes this file) and says what each part is for */
const LNS={
scalp:{
hello:[
["I found this on my way over here.", "I'm willing to part with it, but for a... *reasonable price*...", "Huehuehue..."],
["Psst. Over here. You didn't see me, and I didn't see these."],
["Fell off the back of a ute. Every last one of them."],
["No receipts, no refunds, no questions. Lovely to meet you."]],
again:[
["Back already? You've got taste. Or a problem."],
["My favourite customer! I say that to everyone. Today I nearly mean it."],
["Look who it is! The prices went up when I saw you coming."]],
sale:[
["A pleasure doing business. Mostly mine.", "Huehuehue..."],
["Sold! No take-backs."],
["You drive a hard bargain. Not hard enough, but hard."],
["It suits you. So does being broke."]],
nosale:[
["Fine. Walk away. See if I cry. I won't."],
["Your loss. I've seen how you stack fruit."],
["Someone else will want it. Someone with vision."]],
poor:[
["That's not a price. That's pocket lint."],
["Come back when your pockets jingle."],
["I take coins. Not hopes."],
["I'd give you a discount, but then I'd have to live with myself."]],
rich:[
["My, what heavy pockets you have."],
["Is all that for me? You shouldn't have. Well, you should."],
["Funny thing. The price just changed."]],
soldout:[
["That's the lot. All that's left is the hen."],
["Cleaned me out! I'd be upset if I weren't so rich."],
["Nothing left but the coat, and the coat's not for sale.", "...How much?"]],
bye:[
["You never saw me."],
["Off you trot. Mind the boss."],
["I'll find you. I always do.", "Huehuehue..."]],
done:[
["Pleasure doing business with you.", "Huehuehue..."],
["Don't look so sad. They were nearly yours the first time."],
["You're a good egg. I'd know, I've got two."],
["Tell your friends. Not the police ones."],
["If anyone asks, you found it like that."]],
nothing:[
["All that looking and no buying? Rude."],
["Suit yourself. The hen liked you, too."],
["Not even one? I polished them with my own sleeve."],
["Fine. Next time they'll cost more."]],
hen:[
["The hen's not for sale. Don't ask."],
["What hen?"],
["She's my accountant."],
["She came with the coat."],
["Eyes on the goods, not on the bird."]],
under:[
["...You didn't see that."]],
limit:[
["Three's my limit. The last one has sentimental value."]]},
reg:{
hello:[
["Davo! Mate! Get over here!", "I still owe you for that... for that...", "Zzz...", "Eh? Right! The esky. Take something and we're square."],
["Davo! You've changed your hair. Or your head."],
["Look who it is! I've been standing here for you since Tuesday.", "What's today?"],
["Shh. The ground's moving. Give it a sec.", "...There she goes."]],
again:[
["Davo! Twice in one day! Or is it two Davos?"],
["Did I pay you back yet?", "...Better do it again."],
["Good to see ya, Davo. Both of ya."],
["This reminds me of the time we...", "Zzz...", "...and that's why I'm not allowed at the zoo."]],
gum:[
["Is that a gum tree? In *your* orchard?", "Davo. Mate. I've been saving something for you."],
["I can smell that gum tree from here.", "You're a good friend, Davo. So's your tree."]],
esky:[
["Nice and cold. Don't mind the bird."],
["Picked it all myself. Or found it. One of those."],
["Take one. There's about six in there."]],
take:[
["Good choice! What was it?"],
["That's us square, Davo. Till I owe you again."],
["I looked after that one like it was mine. It might be mine."]],
junk:[
["That's a family heirloom, that."],
["I've been looking for that!", "Nah, you keep it. You need it more."],
["See? Davo knows quality."]],
nothing:[
["Nothing? After all I've... after all...", "Zzz...", "Still here? Good on ya."],
["More for me, then."],
["Suit yourself, Davo. Now I owe you double."]],
ibis:[
["What bird?"],
["She's with me. I think."],
["Don't feed her. She's had my chips."],
["That's Cheryl. Don't look her in the eye."]],
under:[
["...I'm right! I'm all right!"]]},
swin:{
hello:[
["Step up, step up! Three cups, two paws and no tricks.", "Lend me a charm and keep your eye on the cup. Find it, and it comes back *better*."],
["You look lucky. You also look tired. Perfect."],
["Watch the cup, friend. Not the ears. Everybody watches the ears."],
["I'm an honest rabbit. Ask any of my children. Ask all two hundred."]],
again:[
["Back for more? The cups missed you."],
["You again! Good. The kids need shoes.", "They've got four feet each, you know."],
["I've been practising. That's not a threat.", "It's a bit of a threat."]],
ask:[
["Which charm? I'll be gentle."],
["Pick a good one. I like good ones."]],
speed:[
["The faster I go, the sweeter it comes back."],
["How's your eyesight today?"]],
shuffle:[
["Round and round it goes..."],
["Don't blink."],
["Is it this one? Is it that one?"]],
pick:[
["Well? Which cup?"],
["Take your time. It won't move. Probably."]],
win:[
["Hm! Good eyes. I'll need faster paws."],
["Fair's fair. Take it before I change my mind."],
["You found it? Nobody finds it. Who told you?"]],
lose:[
["Ohh, so close! It wasn't close."],
["Not that one! Here, have this instead. It's nearly the same."],
["Bad luck! I love bad luck. When it's yours."]],
baby:[
["How did you get in there?"],
["That's Number 43. Say hello, 43."],
["Ignore that one. It's on a break."]],
nothing:[
["Too clever for me, are you? We'll see."],
["Walk on, then. I'll be around. There's a lot of us."]],
bye:[
["Count your charms. Go on. All there? Shame."],
["Lovely doing tricks. I mean business."],
["Tell your friends. Bring their charms."]]},
tyg:{
hello:[
["Ey lad.", "Short on coin, are we? I can *help* with that."],
["Ey lad. Come under the lamp where I can see your pockets."],
["You look like someone with big plans and small change."]],
again:[
["Ey lad. Back again?"],
["I never forget a face. Or a number."]],
case:[
["Go on, have a look. No touching till we've shook on it."],
["Every coin's clean. I washed them myself."]],
loan:[
["Pleasure, lad. I'll be seeing you.", "Hahaha..."],
["Spend it quick. It's already costing you."]],
item:[
["Look after it. It's still half mine.", "Hahaha..."],
["Pay me when you can. And by that, I mean *soon*."]],
paid:[
["All of it? Up front? You're no fun."],
["Paid in full. I'm nearly disappointed."]],
nothing:[
["Suit yourself. I'm always under a lamp somewhere."],
["No debts? What a sad way to live."]],
owe:[
["You and me have business, lad. *Next boss.*"],
["Tick tock, lad. The number only goes one way."]],
back:[
["Square. Come see me any time you're desperate."],
["Every last coin. I'm nearly disappointed."]]},
tygc:{
hello:[
["Ey lad.", "The boss has been and gone. And no money.", "I'm not angry. I'm just disappointed.", "No. Wait. *I'M ANGRY!*"]],
take:[
["Empty your pockets. What's mine is mine."]],
below:[
["That's not enough. *Keep going.*"]],
item:[
["And I'll have *this* back."]],
sold:[
["You got rid of it? Then you pay for *that* as well."]],
end:[
["Now we're square. You don't look happy about it."],
["Same time next time, lad?"]]},
lou:{
hello:[
["Yoo-hoo! I'm Lou, I run this loo.", "Pull the chain for me, would you?"]],
again:[
["Back in the queue? Good on you, says Lou."]],
good1:[
["Woo-hoo! Straight down the loo!"]],
good2:[
["That's two! Ripper view from the loo."]],
good3:[
["Strewth, all three went through! Anything common to rare, or cursed, for you."]],
miss:[
["Ooh, boo. That one never went through."]],
none:[
["Pee-yew. Nothing this time for you."]],
pick:[
["Have a good look through. Which one will it be, blue?"]],
hand:[
["Good as new. Just don't ask where it's been, will you?"]],
full:[
["No room for something new? Swap one, or take a note from Lou."]],
packed:[
["No room for something new? You'll have to swap one, blue."]],
note:[
["Here's a Lou O's U. Keep it dry, whatever you do."]],
back:[
["You want to use Lou's O U? Go and choose!"]],
bye:[
["Toodle-oo! Mind the redback in the loo."]],
spider:[
["Oi, shoo! He's lived here longer than you."]]},
bev:{
hello:[
["Lovely orchard, darl.", "Which bit am I eating?"]],
again:[
["You again, darl. I skipped brekkie."]],
eat:[
["Down the hatch."]],
seeds:[
["Waste not, want not. Pop these where you like."]],
left:[
["There's still some in the tray, darl."]],
plant:[
["They come up better after I've had them."]],
no:[
["Suit yourself. I'll eat the next bloke's."]],
bye:[
["Ta, darl. Kids! We're off."]],
chick:[
["He's had his. Don't let him tell you he hasn't."]]}};
