if you've played any incremental game on roblox you've probably seen a shop like this:

| lvl | upgrade A | upgrade B |
|---|---|---|
| 1 | coins ×5 | coins ×2 |
| 2 | ×5 → ×10 | ×2 → ×4 |
| 3 | ×10 → ×20 | ×4 → ×8 |

your coin rate is just the two multipliers **multiplied together**:

$$
\text{coin multiplier} = A \times B
$$

so A lvl 2 and B lvl 2 gives you $10 \times 4 = 40$.

ok so here's the question. you already have lvl 1 in both, which one do you level up first?

A *looks* better right? bigger numbers, and it jumps by 5 when B only jumps by 2. but it actually doesn't matter, both give you the exact same coins.

## what your brain sees vs what you actually get

your brain adds stuff up. it sees "10 and 4" and kind of pictures two bars stuck end to end. but the game multiplies, and multiplying is an **area**. A is the width, B is the height, and your coins are the squares inside.

<figure class="dg">
<svg viewBox="0 0 290 172" role="img" aria-label="Top: a bar of 10 plus a bar of 4, totalling 14. Bottom: a 10 by 4 rectangle of 40 squares.">
<defs><pattern id="g1" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0V12H0" class="grid"/></pattern></defs>
<text x="24" y="26">what it looks like: 10 + 4</text>
<rect x="24" y="36" width="120" height="20" class="a"/><rect x="144" y="36" width="48" height="20" class="b"/>
<text x="202" y="51" class="soft">= 14</text>
<text x="24" y="96">what you get: 10 × 4</text>
<rect x="24" y="108" width="120" height="48" class="area"/><rect x="24" y="108" width="120" height="48" fill="url(#g1)"/>
<rect x="24" y="104" width="120" height="4" class="a"/><rect x="20" y="108" width="4" height="48" class="b"/>
<text x="160" y="136" class="soft">= 40 squares</text>
</svg>
<figcaption>blue = upgrade A, orange = upgrade B. your coins are the area not the length</figcaption>
</figure>

## why both upgrades are worth the same

start at lvl 1 in both: $5 \times 2 = 10$.

- level up A: $10 \times 2 = 20$
- level up B: $5 \times 4 = 20$

stretching the width from 5 to 10 doubles the rectangle. stretching the height from 2 to 4 also doubles it. same area.

<figure class="dg">
<svg viewBox="0 0 410 150" role="img" aria-label="A 5 by 2 rectangle of 10 squares. Upgrading A makes it 10 by 2, upgrading B makes it 5 by 4. Both are 20 squares.">
<defs><pattern id="g2" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0V12H0" class="grid"/></pattern></defs>
<text x="24" y="30">now: 5 × 2 = 10</text>
<rect x="24" y="48" width="60" height="24" class="area"/><rect x="24" y="48" width="60" height="24" fill="url(#g2)"/>
<text x="132" y="30">lvl A: 10 × 2 = 20</text>
<rect x="132" y="48" width="60" height="24" class="area"/><rect x="192" y="48" width="60" height="24" class="new-a"/><rect x="132" y="48" width="120" height="24" fill="url(#g2)"/>
<text x="288" y="30">lvl B: 5 × 4 = 20</text>
<rect x="288" y="48" width="60" height="24" class="area"/><rect x="288" y="72" width="60" height="24" class="new-b"/><rect x="288" y="48" width="60" height="48" fill="url(#g2)"/>
<text x="24" y="132" class="soft">each upgrade adds the same 10 squares</text>
</svg>
<figcaption>the shaded bit is what each upgrade adds</figcaption>
</figure>

so the rule is: **an upgrade is worth its ratio, not its difference.** what matters is how many times bigger the multiplier gets:

$$
\text{gain} = \frac{\text{new multiplier}}{\text{old multiplier}}
$$

- A lvl 2: $10 \div 5 = 2$
- B lvl 2: $4 \div 2 = 2$

both are x2 so they're the same. the "+5" and "+2" are just a distraction.

## counting in doublings

a nice way to think about it is counting how many **doublings** each level gives you. that's just the $\log_2$ of the ratio.

$$
\text{doublings} = \log_2\!\left(\frac{\text{new}}{\text{old}}\right)
$$

logs turn multiplying into adding, which is the thing our brains are actually good at:

$$
\log_2(A \times B) = \log_2 A + \log_2 B
$$

so in doublings, the two upgrades really *do* just stack end to end.

| lvl | A | A doublings | B | B doublings |
|---|---|---|---|---|
| 1 | ×1 → ×5 | 2.32 | ×1 → ×2 | 1 |
| 2 | ×5 → ×10 | 1 | ×2 → ×4 | 1 |
| 3 | ×10 → ×20 | 1 | ×4 → ×8 | 1 |

now you can see the actual difference. A's **first** level is the special one. going from nothing to x5 is 2.3 doublings, B's first level is only 1. after that every level of either upgrade is exactly one doubling.

so if you've got nothing yet, buy A first. once you have lvl 1 in both it's a tie.

## the trap: big numbers, small gains

later on it gets sneakier. say you've got A at x100 and B at x2, so x200 total. next levels are:

- A: ×100 → ×110 (+10)
- B: ×2 → ×3 (+1)

"+10" sounds 10 times better than "+1". but check the ratios:

$$
\frac{110}{100} = 1.1 \qquad \text{vs} \qquad \frac{3}{2} = 1.5
$$

- buy A: $110 \times 2 = 220$ coins
- buy B: $100 \times 3 = 300$ coins

the "+1" upgrade gets you 5x more extra coins (+100 vs +20).

on a doubling scale (every x2 is the same distance) it's pretty obvious:

<figure class="dg">
<svg viewBox="0 0 410 140" role="img" aria-label="A number line where each doubling is the same distance. From 200, upgrading A only reaches 220, while upgrading B reaches 300.">
<line x1="30" y1="80" x2="390" y2="80" class="axis"/>
<line x1="30" y1="74" x2="30" y2="86" class="axis"/><line x1="150" y1="74" x2="150" y2="86" class="axis"/><line x1="270" y1="74" x2="270" y2="86" class="axis"/><line x1="390" y1="74" x2="390" y2="86" class="axis"/>
<text x="30" y="134" text-anchor="middle" class="soft">100</text><text x="150" y="134" text-anchor="middle" class="soft">200</text><text x="270" y="134" text-anchor="middle" class="soft">400</text><text x="390" y="134" text-anchor="middle" class="soft">800</text>
<circle cx="150" cy="80" r="5" class="ink"/>
<line x1="150" y1="56" x2="166.5" y2="56" class="arrow-a"/><circle cx="166.5" cy="56" r="4" class="a"/>
<text x="174" y="60">A: +10 → 220 (×1.1)</text>
<line x1="150" y1="104" x2="220.2" y2="104" class="arrow-b"/><circle cx="220.2" cy="104" r="4" class="b"/>
<text x="228" y="108">B: +1 → 300 (×1.5)</text>
<text x="30" y="24" class="soft">each tick is one doubling</text>
</svg>
<figcaption>from x200 the "+10" barely moves you. the "+1" moves you over half a doubling</figcaption>
</figure>

basically a "+1" on a small multiplier often beats a "+10" on a big one, because the small one has way more room to grow ratio wise.

## when levels cost different amounts

obviously real shops charge different prices. to compare, divide the gain by the cost:

$$
\text{value per coin} = \frac{\log_2(\text{new} / \text{old})}{\text{cost}}
$$

e.g. A lvl 3 (x10 >> x20) costs 1,000 coins and B lvl 3 (x4 >> x8) costs 300 coins.

- A: $1 \div 1000 = 0.001$ doublings per coin
- B: $1 \div 300 \approx 0.0033$ doublings per coin

both are one doubling but B is more than 3x cheaper. so buy B.

## robux boosts: plus or times?

loads of games sell a **x2 boost** for robux. whether it's worth it depends on one thing the shop basically never tells you: does it **add** to your other multiplier or **multiply** with it?

say your other multiplier is x10.

$$
\text{added: } 10 + 2 = 12 \qquad \text{multiplied: } 10 \times 2 = 20
$$

<figure class="dg">
<svg viewBox="0 0 320 172" role="img" aria-label="Top: a bar of 10 with 2 added on, totalling 12. Bottom: a 10 by 2 rectangle where the boost doubles the area to 20.">
<defs><pattern id="g4" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0V12H0" class="grid"/></pattern></defs>
<text x="24" y="26">added: 10 + 2</text>
<rect x="24" y="36" width="120" height="20" class="a"/><rect x="144" y="36" width="24" height="20" class="r"/>
<text x="178" y="51" class="soft">= ×12, only 20% more</text>
<text x="24" y="96">multiplied: 10 × 2</text>
<rect x="24" y="108" width="120" height="12" class="area"/><rect x="24" y="120" width="120" height="12" class="new-r"/><rect x="24" y="108" width="120" height="24" fill="url(#g4)"/>
<rect x="24" y="104" width="120" height="4" class="a"/><rect x="20" y="108" width="4" height="24" class="r"/>
<text x="160" y="124" class="soft">= ×20, twice as much</text>
</svg>
<figcaption>gold = the robux boost. added it's a tiny bit on the end. multiplied it doubles the whole area</figcaption>
</figure>

a multiplied x2 always doubles your coins. an added x2 gets worth less and less as your other multipliers go up, because 2 is a smaller and smaller chunk of the total:

$$
\text{real boost} = \frac{m + 2}{m}
$$

| other $m$ | added | real boost | multiplied |
|---|---|---|---|
| ×1 | ×3 | ×3.00 | ×2 |
| ×2 | ×4 | ×2.00 | ×4 |
| ×10 | ×12 | ×1.20 | ×20 |
| ×50 | ×52 | ×1.04 | ×100 |
| ×1,000 | ×1,002 | ×1.002 | ×2,000 |

right at the start an added boost can actually beat a multiplied one. but late game an added x2 does pretty much nothing. if it shows up on the same "boost" line as your other multipliers it's probably added. some games also count "x2" as **+100%**, which only adds 1 not 2, so it's worth even less.

## tldr

- **ratios not differences.** compare new ÷ old, not "+5 vs +2"
- **count doublings.** every x2 is one step, doesn't matter where it's from
- **first levels are special.** x1 >> x5 is a way bigger ratio than x5 >> x10
- **small multipliers grow fastest.** "+1" on x2 beats "+10" on x100
- **divide by cost.** best buy = most doublings per coin
- **plus or times?** a multiplied robux x2 always doubles you. an added one fades
