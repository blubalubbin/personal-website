If you've played an incremental game on Roblox, you've seen a shop like this:

| Level | Upgrade A | Upgrade B |
|---|---|---|
| 1 | coins ×5 | coins ×2 |
| 2 | ×5 → ×10 | ×2 → ×4 |
| 3 | ×10 → ×20 | ×4 → ×8 |

Your coin rate is the two multipliers **multiplied together**:

$$
\text{coin multiplier} = A \times B
$$

So with A at level 2 and B at level 2, you get $10 \times 4 = 40$.

Here's the question. You already have level 1 of both. Which do you buy next?

A *looks* better. Its numbers are bigger, and it jumps by 5 where B only jumps by 2. But it doesn't matter which you buy. Both give exactly the same coins.

## What your brain sees vs what you get

Our gut adds things up. It sees "10 and 4" and pictures two bars stuck end to end. But the game multiplies, and a product is an **area**: A is the width, B is the height, and your coins are the squares inside.

<figure class="dg">
<svg viewBox="0 0 290 172" role="img" aria-label="Top: a bar of 10 plus a bar of 4, totalling 14. Bottom: a 10 by 4 rectangle of 40 squares.">
<defs><pattern id="g1" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0V12H0" class="grid"/></pattern></defs>
<text x="24" y="26">What it looks like: 10 + 4</text>
<rect x="24" y="36" width="120" height="20" class="a"/><rect x="144" y="36" width="48" height="20" class="b"/>
<text x="202" y="51" class="soft">= 14</text>
<text x="24" y="96">What you get: 10 × 4</text>
<rect x="24" y="108" width="120" height="48" class="area"/><rect x="24" y="108" width="120" height="48" fill="url(#g1)"/>
<rect x="24" y="104" width="120" height="4" class="a"/><rect x="20" y="108" width="4" height="48" class="b"/>
<text x="160" y="136" class="soft">= 40 squares</text>
</svg>
<figcaption>Blue is Upgrade A, orange is Upgrade B. Your coins are the area, not the length.</figcaption>
</figure>

## Why both upgrades are worth the same

Start at level 1 of each: $5 \times 2 = 10$.

- Level up A: $10 \times 2 = 20$.
- Level up B: $5 \times 4 = 20$.

Stretching the width from 5 to 10 doubles the rectangle. Stretching the height from 2 to 4 also doubles it. Same new area.

<figure class="dg">
<svg viewBox="0 0 410 150" role="img" aria-label="A 5 by 2 rectangle of 10 squares. Upgrading A makes it 10 by 2, upgrading B makes it 5 by 4. Both are 20 squares.">
<defs><pattern id="g2" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0V12H0" class="grid"/></pattern></defs>
<text x="24" y="30">Now: 5 × 2 = 10</text>
<rect x="24" y="48" width="60" height="24" class="area"/><rect x="24" y="48" width="60" height="24" fill="url(#g2)"/>
<text x="132" y="30">Level A: 10 × 2 = 20</text>
<rect x="132" y="48" width="60" height="24" class="area"/><rect x="192" y="48" width="60" height="24" class="new-a"/><rect x="132" y="48" width="120" height="24" fill="url(#g2)"/>
<text x="288" y="30">Level B: 5 × 4 = 20</text>
<rect x="288" y="48" width="60" height="24" class="area"/><rect x="288" y="72" width="60" height="24" class="new-b"/><rect x="288" y="48" width="60" height="48" fill="url(#g2)"/>
<text x="24" y="132" class="soft">Each upgrade adds the same 10 squares.</text>
</svg>
<figcaption>The shaded part is what each upgrade adds.</figcaption>
</figure>

The rule: **an upgrade is worth its ratio, not its difference.** What counts is how many times bigger the multiplier gets:

$$
\text{gain} = \frac{\text{new multiplier}}{\text{old multiplier}}
$$

- A level 2: $10 \div 5 = 2$
- B level 2: $4 \div 2 = 2$

Both are ×2, so they're the same. The "+5" and "+2" are a distraction.

## Counting in doublings

A handy way to see this: count how many **doublings** each level gives you. That's the $\log_2$ of the ratio.

$$
\text{doublings} = \log_2\!\left(\frac{\text{new}}{\text{old}}\right)
$$

Logs turn multiplying into adding, which is the thing our gut is good at:

$$
\log_2(A \times B) = \log_2 A + \log_2 B
$$

So in "doublings", the two upgrades really *do* just stack end to end.

| Level | A | A doublings | B | B doublings |
|---|---|---|---|---|
| 1 | ×1 → ×5 | 2.32 | ×1 → ×2 | 1 |
| 2 | ×5 → ×10 | 1 | ×2 → ×4 | 1 |
| 3 | ×10 → ×20 | 1 | ×4 → ×8 | 1 |

Now the real difference shows up. A's **first** level is the special one: going from nothing to ×5 is 2.3 doublings, while B's first level is only 1. After that, every level of either upgrade is exactly one doubling.

If you start with nothing, buy A first. Once you own level 1 of both, it's a tie.

## The trap: big numbers, small gains

Shops get sneakier later. Say you have A at ×100 and B at ×2, for a total of ×200. The next levels are:

- A: ×100 → ×110 (+10)
- B: ×2 → ×3 (+1)

"+10" sounds ten times better than "+1". Check the ratios:

$$
\frac{110}{100} = 1.1 \qquad \text{vs} \qquad \frac{3}{2} = 1.5
$$

- Buy A: $110 \times 2 = 220$ coins.
- Buy B: $100 \times 3 = 300$ coins.

The "+1" upgrade gives you five times as many extra coins (+100 vs +20).

On a doubling scale, where every ×2 is the same distance, the difference is easy to see:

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
<text x="30" y="24" class="soft">Each tick is one doubling</text>
</svg>
<figcaption>From ×200, the "+10" barely moves you. The "+1" moves you over half a doubling.</figcaption>
</figure>

A "+1" on a small multiplier often beats a "+10" on a big one, because the small multiplier has more room to grow in ratio terms.

## When levels cost different amounts

Real shops charge different prices. To compare, divide the gain by the cost:

$$
\text{value per coin} = \frac{\log_2(\text{new} / \text{old})}{\text{cost}}
$$

Example: A level 3 (×10 → ×20) costs 1,000 coins. B level 3 (×4 → ×8) costs 300 coins.

- A: $1 \div 1000 = 0.001$ doublings per coin
- B: $1 \div 300 \approx 0.0033$ doublings per coin

Both are one doubling, but B is more than three times cheaper. Buy B.

## Robux boosts: plus or times?

Many games sell a **×2 boost** for Robux. Whether it's worth it depends on one detail the shop rarely tells you: does it **add** to another multiplier, or **multiply** with it?

Say your other multiplier is ×10.

$$
\text{added: } 10 + 2 = 12 \qquad \text{multiplied: } 10 \times 2 = 20
$$

<figure class="dg">
<svg viewBox="0 0 320 172" role="img" aria-label="Top: a bar of 10 with 2 added on, totalling 12. Bottom: a 10 by 2 rectangle where the boost doubles the area to 20.">
<defs><pattern id="g4" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0V12H0" class="grid"/></pattern></defs>
<text x="24" y="26">Added: 10 + 2</text>
<rect x="24" y="36" width="120" height="20" class="a"/><rect x="144" y="36" width="24" height="20" class="r"/>
<text x="178" y="51" class="soft">= ×12, only 20% more</text>
<text x="24" y="96">Multiplied: 10 × 2</text>
<rect x="24" y="108" width="120" height="12" class="area"/><rect x="24" y="120" width="120" height="12" class="new-r"/><rect x="24" y="108" width="120" height="24" fill="url(#g4)"/>
<rect x="24" y="104" width="120" height="4" class="a"/><rect x="20" y="108" width="4" height="24" class="r"/>
<text x="160" y="124" class="soft">= ×20, twice as much</text>
</svg>
<figcaption>Gold is the Robux boost. Added, it's a sliver on the end. Multiplied, it doubles the whole area.</figcaption>
</figure>

A multiplied ×2 always doubles your coins. An added ×2 is worth less and less as your other multipliers grow, because 2 becomes a smaller slice of the total:

$$
\text{real boost} = \frac{m + 2}{m}
$$

| Other $m$ | Added | Real boost | Multiplied |
|---|---|---|---|
| ×1 | ×3 | ×3.00 | ×2 |
| ×2 | ×4 | ×2.00 | ×4 |
| ×10 | ×12 | ×1.20 | ×20 |
| ×50 | ×52 | ×1.04 | ×100 |
| ×1,000 | ×1,002 | ×1.002 | ×2,000 |

Right at the start an added boost can even beat a multiplied one. Late game, an added ×2 does almost nothing. If it's on the same "boost" line as your other multipliers, it's probably added. Some games also count "×2" as **+100%**, which adds just 1 instead of 2, making it worth even less.

## The cheat sheet

- **Ratios, not differences.** Compare new ÷ old, never "+5 vs +2".
- **Count doublings.** Each ×2 is one step, wherever it comes from.
- **First levels are special.** Going from ×1 to ×5 is a much bigger ratio than ×5 to ×10.
- **Small multipliers grow fastest.** A "+1" on ×2 beats a "+10" on ×100.
- **Divide by cost.** The best buy is the most doublings per coin.
- **Ask: plus or times?** A multiplied Robux ×2 always doubles you. An added one fades.
