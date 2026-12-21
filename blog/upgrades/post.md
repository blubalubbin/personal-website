if you've played any incremental game on roblox you've probably seen a shop like this:

<div class="shop" role="img" aria-label="Shop. Upgrade A: lvl 1 x5, lvl 2 x5 to x10, lvl 3 x10 to x20. Upgrade B: lvl 1 x2, lvl 2 x2 to x4, lvl 3 x4 to x8.">
<div class="shop-head"><b>shop</b><span>coins x1</span></div>
<div class="shop-cols">
<div class="col ca"><b>upgrade A</b><div class="lv"><i>lvl 1</i>x5</div><div class="lv"><i>lvl 2</i>x5 >> x10</div><div class="lv"><i>lvl 3</i>x10 >> x20</div></div>
<div class="col cb"><b>upgrade B</b><div class="lv"><i>lvl 1</i>x2</div><div class="lv"><i>lvl 2</i>x2 >> x4</div><div class="lv"><i>lvl 3</i>x4 >> x8</div></div>
</div>
</div>

your coin rate is just the two multipliers **multiplied together**:

$$
\text{coin multiplier} = A \times B
$$

ok so here's the question. you've already got lvl 1 in both, so you're on $5 \times 2 = 10$. which one do you level up next?

<div class="shop" role="img" aria-label="Shop with lvl 1 of both owned. The options are A lvl 2, x5 to x10, and B lvl 2, x2 to x4.">
<div class="shop-head"><b>shop</b><span>coins x10</span></div>
<div class="shop-cols">
<div class="col ca"><b>upgrade A</b><div class="lv own"><i>lvl 1</i>x5 ✓</div><div class="lv pick"><i>lvl 2</i>x5 >> x10<em>buy?</em></div><div class="lv off"><i>lvl 3</i>x10 >> x20</div></div>
<div class="col cb"><b>upgrade B</b><div class="lv own"><i>lvl 1</i>x2 ✓</div><div class="lv pick"><i>lvl 2</i>x2 >> x4<em>buy?</em></div><div class="lv off"><i>lvl 3</i>x4 >> x8</div></div>
</div>
</div>

A *looks* better right? bigger numbers, and it jumps by 5 when B only jumps by 2. but it actually doesn't matter, both give you the exact same coins.

## what your brain sees vs what you actually get

your brain adds stuff up. buy A and you picture 10 and 2 stuck end to end. buy B and it's 5 and 4.

<figure class="dg">
<svg viewBox="0 0 300 130" role="img" aria-label="Buying A looks like a bar of 10 plus 2, which is 12. Buying B looks like 5 plus 4, which is 9.">
<text x="24" y="24">buy A: 10 + 2</text>
<rect x="24" y="32" width="120" height="20" class="a"/><rect x="144" y="32" width="24" height="20" class="b"/>
<text x="178" y="47" class="soft">= 12</text>
<text x="24" y="88">buy B: 5 + 4</text>
<rect x="24" y="96" width="60" height="20" class="a"/><rect x="84" y="96" width="48" height="20" class="b"/>
<text x="142" y="111" class="soft">= 9</text>
</svg>
<figcaption>adding them up, A looks like the clear winner</figcaption>
</figure>

but the game doesn't add, it multiplies. and multiplying is an **area**. A is the width (blue), B is the height (orange), and your coins are the squares inside.

<figure class="dg">
<svg viewBox="0 0 410 150" role="img" aria-label="A 5 by 2 rectangle of 10 squares. Upgrading A makes it 10 by 2, upgrading B makes it 5 by 4. Both are 20 squares.">
<defs><pattern id="g2" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0V12H0" class="grid"/></pattern></defs>
<text x="24" y="30">now: 5 × 2 = 10</text>
<rect x="24" y="48" width="60" height="24" class="area"/><rect x="24" y="48" width="60" height="24" fill="url(#g2)"/>
<rect x="24" y="44" width="60" height="4" class="a"/><rect x="20" y="48" width="4" height="24" class="b"/>
<text x="132" y="30">buy A: 10 × 2 = 20</text>
<rect x="132" y="48" width="60" height="24" class="area"/><rect x="192" y="48" width="60" height="24" class="new-a"/><rect x="132" y="48" width="120" height="24" fill="url(#g2)"/>
<rect x="132" y="44" width="120" height="4" class="a"/><rect x="128" y="48" width="4" height="24" class="b"/>
<text x="288" y="30">buy B: 5 × 4 = 20</text>
<rect x="288" y="48" width="60" height="24" class="area"/><rect x="288" y="72" width="60" height="24" class="new-b"/><rect x="288" y="48" width="60" height="48" fill="url(#g2)"/>
<rect x="288" y="44" width="60" height="4" class="a"/><rect x="284" y="48" width="4" height="48" class="b"/>
<text x="24" y="132" class="soft">each upgrade adds the same 10 squares</text>
</svg>
<figcaption>the shaded bit is what each upgrade adds</figcaption>
</figure>

buying A stretches the width from 5 to 10, which doubles the rectangle. buying B stretches the height from 2 to 4, which also doubles it. both end up as 20 squares, so it's a tie.

## ratios not differences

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

## what you've got divides what you get

another way to think about it: whatever you've already got from an upgrade **divides** what the next level gives you.

e.g. B lvl 2 says x2 >> x4. but you already have the x2, so you're only actually getting:

$$
\frac{\text{x4}}{\text{x2 you already have}} = \text{x2}
$$

the shop shows you the new total, not what you're actually gaining. so just divide by what you've got:

$$
\text{real gain} = \frac{\text{new}}{\text{what you've got}} = 1 + \frac{\text{increase}}{\text{what you've got}}
$$

| shop says | you've got | real gain |
|---|---|---|
| x1 >> x5 | x1 | x5 |
| x5 >> x10 | x5 | x2 |
| x10 >> x20 | x10 | x2 |
| x2 >> x4 | x2 | x2 |
| x100 >> x110 | x100 | x1.1 |

that second form is the important bit. the same "+10" gets divided by more and more as you level up, so every + you see in the shop is worth less the more you've already got. that's what makes the next one a trap.

## the trap: big numbers, small gains

later on it gets sneakier. say you've got A at x100 and B at x2, so x200 total. next levels are:

<div class="shop" role="img" aria-label="Shop at x200. The options are A, x100 to x110, and B, x2 to x3.">
<div class="shop-head"><b>shop</b><span>coins x200</span></div>
<div class="shop-cols">
<div class="col ca"><b>upgrade A</b><div class="lv own"><i>lvl 12</i>x100 ✓</div><div class="lv pick"><i>lvl 13</i>x100 >> x110<em>+10</em></div></div>
<div class="col cb"><b>upgrade B</b><div class="lv own"><i>lvl 1</i>x2 ✓</div><div class="lv pick"><i>lvl 2</i>x2 >> x3<em>+1</em></div></div>
</div>
</div>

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

e.g. you've got lvl 2 in both, and lvl 3 costs 1,000 coins for A but only 300 for B:

<div class="shop" role="img" aria-label="Shop at x40. A lvl 3, x10 to x20, costs 1,000 coins. B lvl 3, x4 to x8, costs 300 coins.">
<div class="shop-head"><b>shop</b><span>coins x40</span></div>
<div class="shop-cols">
<div class="col ca"><b>upgrade A</b><div class="lv own"><i>lvl 2</i>x10 ✓</div><div class="lv pick"><i>lvl 3</i>x10 >> x20<em>1,000</em></div></div>
<div class="col cb"><b>upgrade B</b><div class="lv own"><i>lvl 2</i>x4 ✓</div><div class="lv pick"><i>lvl 3</i>x4 >> x8<em>300</em></div></div>
</div>
</div>

- A: $1 \div 1000 = 0.001$ doublings per coin
- B: $1 \div 300 \approx 0.0033$ doublings per coin

both are one doubling but B is more than 3x cheaper. so buy B.

## is it even worth buying?

x100 >> x200 is still just a x2, same as x2 >> x4. but buying it costs coins, and saving those coins takes time. so sometimes you're better off not buying it and just earning at your current rate for longer.

say you earn $r$ coins a second, and an upgrade costs $C$ and multiplies your rate by $k$. the upgrade pays for itself after:

$$
\text{payback time} = \frac{C}{(k - 1)\,r}
$$

for a x2 that's just $C \div r$, which is the same time it took you to save up for it.

if you're saving for something that costs $G$, compare the two ways of getting there:

$$
\underbrace{\frac{G}{r}}_{\text{don't buy}} \qquad \text{vs} \qquad \underbrace{\frac{C}{r} + \frac{G}{k\,r}}_{\text{buy first}}
$$

buying first is faster when:

$$
C < G\left(1 - \frac{1}{k}\right)
$$

for a x2 that's $C < \tfrac{1}{2}G$. so **buy a x2 if it costs less than half of what you're saving for.**

e.g. you earn 100/s and want 10,000 coins:

- don't buy: 100s
- x2 for 3,000: 30s to buy it, then 50s at 200/s = 80s. buy it
- x2 for 6,000: 60s to buy it, then 50s = 110s. slower, don't bother

<figure class="dg">
<svg viewBox="0 0 400 210" role="img" aria-label="Coins over time to reach 10,000. No upgrade takes 100 seconds. Buying a x2 for 3,000 drops your coins to zero at 30 seconds then climbs twice as fast, finishing at 80 seconds. Buying one for 6,000 finishes at 110 seconds.">
<line x1="40" y1="40" x2="380" y2="40" class="axis dash"/><text x="40" y="30" class="soft">goal: 10,000</text>
<line x1="40" y1="190" x2="380" y2="190" class="axis"/>
<text x="40" y="206" text-anchor="middle" class="soft">0s</text><text x="190" y="206" text-anchor="middle" class="soft">50s</text><text x="340" y="206" text-anchor="middle" class="soft">100s</text>
<polyline points="40,190 340,40" class="line-soft"/>
<polyline points="40,190 130,145 130,190 280,40" class="line-a"/>
<polyline points="40,190 220,100 220,190 370,40" class="line-b"/>
<circle cx="280" cy="40" r="4" class="a"/><circle cx="340" cy="40" r="4" class="ink"/><circle cx="370" cy="40" r="4" class="b"/>
<text x="50" y="66" class="ta">x2 for 3k: done at 80s</text>
<text x="50" y="84" class="soft">no upgrade: 100s</text>
<text x="50" y="102" class="tb">x2 for 6k: 110s</text>
</svg>
<figcaption>the drops are where you spend your coins. after that you climb twice as fast</figcaption>
</figure>

this also answers "up until a point". the bigger your goal, the more a x2 is worth buying. the closer you are to what you want, the less it's worth it.

## costs grow faster than boosts

most shops make each level cost way more than the last one, but the boost stays the same. e.g. every level costs x3 more and gives another x2.

| lvl | cost | rate before | payback ($C \div r$) |
|---|---|---|---|
| 1 | 300 | 100/s | 3s |
| 2 | 900 | 200/s | 4.5s |
| 3 | 2,700 | 400/s | 6.75s |
| 4 | 8,100 | 800/s | 10.1s |
| 5 | 24,300 | 1,600/s | 15.2s |

every level takes 1.5x longer to pay back than the one before:

$$
\frac{\text{cost growth}}{\text{boost}} = \frac{3}{2} = 1.5
$$

so the upgrade always gets worse eventually. once payback is longer than the time to the next big thing (a new zone, a rebirth), stop buying it.

## gates: rush them

speedrunners in wow talk about level gates. it's the same idea here: a new zone, world or rebirth that multiplies everything by a lot.

e.g. zone 1 earns 10/s. zone 2 unlocks at 1,000 coins and earns 100/s.

- it takes 100s to get to 1,000 and unlock zone 2
- every extra 100s you grind in zone 1 gets you another 1,000 coins
- in zone 2 that's only 10s of earning

<figure class="dg">
<svg viewBox="0 0 400 120" role="img" aria-label="100 seconds of grinding in zone 1 earns the same as 10 seconds in zone 2.">
<text x="24" y="24">100s grinding zone 1</text>
<rect x="24" y="32" width="300" height="20" class="a"/><text x="332" y="47" class="soft">1,000</text>
<text x="24" y="80">10s in zone 2</text>
<rect x="24" y="88" width="30" height="20" class="b"/><text x="62" y="103" class="soft">1,000</text>
</svg>
<figcaption>same coins. 90% of the time spent grinding past the gate is wasted</figcaption>
</figure>

in general, if the next gate multiplies your rate by $g$, a minute spent before it is only worth $\frac{1}{g}$ of a minute after it. so get to the gate as fast as you can, then grind.

## when to rebirth

rebirths reset your coins but give you a permanent boost. the boost usually grows slower the longer you wait, like $\sqrt{\text{coins}}$. so when should you reset?

what you actually want is the most boost per minute. if $R(t)$ is the boost you'd get for rebirthing after $t$ minutes, you want the biggest:

$$
\frac{R(t)}{t}
$$

that happens when:

$$
R'(t) = \frac{R(t)}{t}
$$

which looks scary but it's just this: draw a line from the start that *just* touches the curve. where it touches is the best time to rebirth.

<figure class="dg">
<svg viewBox="0 0 400 200" role="img" aria-label="A curve of rebirth reward over time, slow at first, then fast, then flattening. A straight line from the origin touches the curve at the best time to rebirth.">
<line x1="40" y1="170" x2="380" y2="170" class="axis"/><line x1="40" y1="170" x2="40" y2="20" class="axis"/>
<text x="380" y="188" text-anchor="end" class="soft">time in this run</text><text x="46" y="20" class="soft">rebirth boost</text>
<polyline points="40.0,170.0 48.2,169.2 56.5,166.9 64.8,163.1 73.0,158.0 81.2,151.6 89.5,144.3 97.8,136.3 106.0,127.7 114.2,118.8 122.5,109.8 130.8,100.9 139.0,92.3 147.2,84.1 155.5,76.5 163.8,69.5 172.0,63.2 180.2,57.6 188.5,52.6 196.8,48.4 205.0,44.8 213.2,41.7 221.5,39.2 229.8,37.1 238.0,35.5 246.2,34.2 254.5,33.1 262.8,32.3 271.0,31.7 279.2,31.2 287.5,30.9 295.8,30.6 304.0,30.4 312.2,30.3 320.5,30.2 328.8,30.1 337.0,30.1 345.2,30.1 353.5,30.0 361.8,30.0 370.0,30.0" class="line-a"/>
<line x1="40" y1="170" x2="212" y2="30" class="line-b"/>
<circle cx="163.2" cy="69.9" r="5" class="b"/>
<line x1="163.2" y1="75" x2="163.2" y2="170" class="axis dash"/>
<text x="172" y="102" class="tb">rebirth here</text>
</svg>
<figcaption>blue = how big your rebirth boost would be. the steepest line from the start that still touches it is the best boost per minute</figcaption>
</figure>

rebirth too early and the boost is tiny. too late and you're sitting on the flat bit where waiting barely adds anything.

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

## it's all geometric series

turns out pretty much every shop runs on geometric series. that's just a sequence where you multiply by the same number $r$ every step, like 1, 2, 4, 8…

**the levels.** x2 >> x4 >> x8 is geometric with $r = 2$. that's why counting doublings works: take logs of a geometric sequence and the steps are all evenly spaced. a "+10 every level" upgrade (x100, x110, x120…) is *arithmetic* instead, which is why its real gain keeps shrinking.

**the costs.** prices are usually geometric too, e.g. each level costs x3 more. so everything you've spent so far is a geometric sum:

$$
\text{total} = \text{base} \cdot \frac{c^n - 1}{c - 1}
$$

with $c = 3$, everything you spent on the earlier levels together is less than **half** of the next level on its own.

<figure class="dg">
<svg viewBox="0 0 400 190" role="img" aria-label="Level costs 100, 300, 900, 2,700 and 8,100 as bars. All of levels 1 to 4 together come to 4,000, less than half of level 5 at 8,100.">
<text x="24" y="20" class="soft">lvl 1</text><rect x="70" y="10" width="4" height="14" class="a"/><text x="80" y="21" class="soft">100</text>
<text x="24" y="44" class="soft">lvl 2</text><rect x="70" y="34" width="11" height="14" class="a"/><text x="87" y="45" class="soft">300</text>
<text x="24" y="68" class="soft">lvl 3</text><rect x="70" y="58" width="33" height="14" class="a"/><text x="109" y="69" class="soft">900</text>
<text x="24" y="92" class="soft">lvl 4</text><rect x="70" y="82" width="100" height="14" class="a"/><text x="176" y="93" class="soft">2,700</text>
<text x="24" y="116" class="soft">lvl 5</text><rect x="70" y="106" width="300" height="14" class="b"/><text x="70" y="136" class="tb">8,100</text>
<text x="24" y="164" class="soft">1–4</text><rect x="70" y="154" width="148" height="14" class="new-a"/><text x="224" y="165" class="soft">all together: 4,000</text>
</svg>
<figcaption>the latest level is most of what you've ever spent on an upgrade</figcaption>
</figure>

**the payback.** if costs go x3 and the boost is x2, payback goes up by x1.5 every level. that's geometric with $r = 1.5$, and when $r > 1$ it just keeps growing forever. that's why you always end up stopping.

**the gates.** this one's the nicest. say each new zone earns $g$ times faster than the last. a minute in the zone before is worth $\frac{1}{g}$ of a minute now, the one before that $\frac{1}{g^2}$, and so on. add all your past zones up:

$$
\frac{1}{g} + \frac{1}{g^2} + \frac{1}{g^3} + \dots = \frac{1}{g - 1}
$$

for $g = 10$ that's about **0.11**. so every zone you've ever played, all added together, is worth about 11% of the same time in the zone you're in now. that's the maths behind "rush the gate".

## a more honest shop

most of the confusion comes from the shop showing the **new total** (x5 >> x10) when what you care about is how much it changes **your coins right now**. so what if the shop just did the divide for you?

an honest shop would show:

$$
\text{shown} = \frac{\text{your coins/s after}}{\text{your coins/s now}}
$$

and, since it knows the price and your rate $r$, how long until it pays for itself:

$$
\text{pays back in} = \frac{\text{cost}}{(\text{shown} - 1)\, r}
$$

here's the trap from earlier. you're at x200, earning 200 coins/s. the normal shop:

<div class="shop" role="img" aria-label="Normal shop at x200. A lvl 13, x100 to x110, costs 500. B lvl 2, x2 to x3, costs 800.">
<div class="shop-head"><b>shop</b><span>coins x200</span></div>
<div class="shop-cols">
<div class="col ca"><b>upgrade A</b><div class="lv pick"><i>lvl 13 · 500 coins</i>x100 >> x110</div></div>
<div class="col cb"><b>upgrade B</b><div class="lv pick"><i>lvl 2 · 800 coins</i>x2 >> x3</div></div>
</div>
<div class="shop-foot">robux boost: x2 coins!</div>
</div>

A looks way better *and* it's cheaper. now the honest one:

<div class="shop honest" role="img" aria-label="Honest shop at 200 coins per second. A makes your coins x1.10 and pays back in 25 seconds. B makes your coins x1.50 and pays back in 8 seconds, marked best buy. The robux boost really gives x1.01.">
<div class="shop-head"><b>honest shop</b><span>200 coins/s</span></div>
<div class="shop-cols">
<div class="col ca"><b>upgrade A</b><div class="lv pick"><i>500 coins · pays back in 25s</i><strong>x1.10</strong> your coins</div></div>
<div class="col cb"><b>upgrade B</b><div class="lv pick"><i>800 coins · pays back in 8s</i><strong>x1.50</strong> your coins<em>best</em></div></div>
</div>
<div class="shop-foot">robux boost: <strong>x1.01</strong> your coins (it's added, not multiplied)</div>
</div>

same upgrades, completely different decision. B costs more but pays itself back 3x faster. and the robux "x2" is exposed as basically nothing.

the nice thing about showing it like this:

- every number is a ratio, so you can compare any two upgrades directly
- the numbers multiply: buy both and you get $1.1 \times 1.5 = 1.65$, so x1.65 your coins
- it works for added boosts, multiplied boosts, gates, anything, because it's just "after ÷ now"
- "pays back in" does the half rule and cost maths for you, so lowest payback = best buy

the catch is it makes the shop way less exciting. "x100 >> x110" feels like a big upgrade, "x1.10" doesn't. and that's kind of the whole point of this post: the big numbers are there because they feel good, not because they tell you anything.

## tldr

- **ratios not differences.** compare new ÷ old, not "+5 vs +2"
- **count doublings.** every x2 is one step, doesn't matter where it's from
- **divide by what you've got.** x2 >> x4 is really just x2, because you already had the x2
- **first levels are special.** x1 >> x5 is a way bigger ratio than x5 >> x10
- **small multipliers grow fastest.** "+1" on x2 beats "+10" on x100
- **divide by cost.** best buy = most doublings per coin
- **half rule.** only buy a x2 if it costs less than half of what you're saving for
- **costs outgrow boosts.** every level pays back slower, so stop at some point
- **rush gates.** time before a big multiplier is worth way less than time after it
- **rebirth on the tangent.** best boost per minute, not the biggest boost
- **plus or times?** a multiplied robux x2 always doubles you. an added one fades
- **it's all geometric.** the latest level and the latest zone are most of everything
- **wish for an honest shop.** after ÷ now, plus payback time, is all you need
