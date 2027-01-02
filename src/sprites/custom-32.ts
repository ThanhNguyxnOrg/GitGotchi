import type { Mood, SpeciesId } from './core'

/**
 * Distinct, hand-crafted 32x32 pixel-art silhouettes (Wave 1).
 * Uses the shared color-role tokens so every theme (including `lcd-retro`)
 * and ghost desaturation work automatically:
 *   '.' = transparent
 *   'o' = outline       'b' = base body     'd' = shadow/dark body
 *   'l' = highlight     'a' = primary accent 'A' = secondary accent
 *   'e' = eye dark      'w' = white         'c' = cheek / pink
 *   'g' = gold / flame
 */
export const CUSTOM_SPRITES_32: Partial<Record<SpeciesId, string[]>> = {
  // Python — coiled snake with raised head, shiny eyes, and forked tongue
  pysnek: [
    '................................',
    '................................',
    '................................',
    '................................',
    '...............oooooo...........',
    '..............obbbbbbo..........',
    '.............obllbbbbbo.........',
    '.............obbweebwbo.........',
    '.............obbeebbebo.........',
    '............oobbbccbbboo........',
    '...........c.obbbbbbbbo.........',
    '..........c.c.oobbbboo..........',
    '...............obbbbo...........',
    '...............oaaaao...........',
    '..............obbbbbbbo.........',
    '.............obllbbbbaao........',
    '.........oooobbbbbbbbaaao.......',
    '.......oobbbbbbbbbbbaaabbo......',
    '......obllbbbbbdddddbbbbddo.....',
    '.....obbbbbbbddooooooodddddo....',
    '....obbaabbbdoobbbbboobddddo....',
    '....obaaabbbobllbbbbobbbbddo....',
    '...obbbbbbbobbbbaaaaabbbbddo....',
    '...obddbbbbobbaaaaaaaabbbddo....',
    '...odddbbbbbddddddddddbbbddo....',
    '....odddbbbbbbbbbbbbbbbbddo.....',
    '.....oodddddddddddddddddoo......',
    '.......ooooooooooooooooo........',
    '................................',
    '................................',
    '................................',
    '................................',
  ],

  // Rust — Ferris-style crab with giant raised pincers and legs
  rustling: [
    '................................',
    '................................',
    '................................',
    '................................',
    '....oooo................oooo....',
    '...obbbbo..............obbbbo...',
    '..obllbbbo............obllbbbo..',
    '..obbboobbo..........obboobbbo..',
    '..obbbo.obbo........obbo.obbbo..',
    '..obddo..obbo......obbo..obddo..',
    '...obbo..obbo..oo..obbo..obbo...',
    '....obbooobbo.oeeo.obbooobbo....',
    '.....oddddobboo..oobboooddo.....',
    '......ooooobbbbbbbbbbooooo......',
    '.........obllbbbbbbbbbo.........',
    '........obbbbbbbbbbbbbbo........',
    '.......obbbbeewbbwweebbbo.......',
    '.......obbbbeewbbwweebbbo.......',
    '.......obbbbccbbbbccbbbbo.......',
    '......obbbbbbbboobbbbbbbbo......',
    '.....obdobbbbbbbbbbbbbbodbo.....',
    '....obdo.obddddddddddbo.odbo....',
    '...obdo..obdoobbbbodbo...odbo...',
    '..obdo..obdo..o..o.odbo...odbo..',
    '..ooo..obdo........odbo....ooo..',
    '.......ooo..........ooo.........',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
  ],

  // Java — steaming coffee mug with curved handle and saucer
  coffee: [
    '................................',
    '................................',
    '...........oo......oo...........',
    '..........oaa......aoo..........',
    '...........oo......oo...........',
    '............oo....oo............',
    '...........oao....oao...........',
    '..........oo..oo...oo...........',
    '.............oao................',
    '..............oo................',
    '................................',
    '......oooooooooooooooooo........',
    '.....owwwwwwwwwwwwwwwwwwo.......',
    '.....owwwaaaaaaaaaaaawwwooooo...',
    '.....owwaAAaaaaaaaaAAwwwoooaoo..',
    '.....owwwwwwwwwwwwwwwwwwo..oao..',
    '.....obbbbbbbbbbbbbbbbbbo..oao..',
    '.....obllbbbbbbbbbbbbbbbo..oao..',
    '.....obllbbeewbbwweebbbboooaoo..',
    '.....obbbbbeewbbwweebbbbooooo...',
    '.....obbbbbccbbbbccbbbbbo.......',
    '.....obbbbbbbboobbbbbbbbo.......',
    '.....obdddddddddddddddddo.......',
    '......obdddddddddddddddo........',
    '.......obbbbbbbbbbbbbbo.........',
    '...oooooddddddddddddddoooooo....',
    '..owwwwwwwwwwwwwwwwwwwwwwwwwo...',
    '..oodddddddddddddddddddddddoo...',
    '....oooooooooooooooooooooooo....',
    '................................',
    '................................',
    '................................',
  ],

  // Shell — iconic Tux penguin with white belly, flippers, orange beak & feet
  tux: [
    '................................',
    '................................',
    '................................',
    '............ooooooo.............',
    '..........oobbbbbbbbo...........',
    '.........obbbllbbbbbbbo.........',
    '........obbllllllllbbbbo........',
    '........obbwwwbbwwwbbbbo........',
    '........obwwewbwwewbbbbo........',
    '........obwwewbwwewbbbbo........',
    '........obbwwwggwwwbbbbo........',
    '........obbbggggggbbbbbo........',
    '........obbbbggggbbbbbbo........',
    '.......obbbllllllllbbbbo........',
    '......obbbllllllllllbbbbo.......',
    '.....obbobllllllllllbobbo.......',
    '....obbbobllllllllllobbbo.......',
    '...obbbbobllllllllllobbbbo......',
    '...obbbdobllllllllllodbbbo......',
    '...odddooblllllllllloodddo......',
    '....ooo.obllllllllllbo.ooo......',
    '........obbbllllllbbbo..........',
    '........obbbddddddbbbo..........',
    '.........oooddddddooo...........',
    '......ooogggoooooogggooo........',
    '.....ogggggggo..ogggggggo.......',
    '.....ooooooooo..ooooooooo.......',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
  ],

  // Docker — friendly blue whale with tail fluke, containers, and water spout
  whale: [
    '................................',
    '................................',
    '.............oo..oo.............',
    '............oao..oao............',
    '...........oa.oooo.ao...........',
    '..............oooo..............',
    '..............oaa...............',
    '..........oo..oooo..oo..........',
    '.........oggo.owwo.oaao.........',
    '.........oggo.owwo.oaao.........',
    '.........oooo.oooo.oooo.........',
    '.......ooooooooooooooooo........',
    '......obllllllllllllllllbo......',
    '.....obllbbbbbbbbbbbbbbbbo......',
    '.oo..obbbbbbbbbbbbbbbbbbbo..oo..',
    'obbo.obbbbbbbbbbbbbbbbbbbo.obbo.',
    'obbboobbbbbbbbbbbbweebbbooobbbo.',
    '.obbobbbbbbbbbbbbbeeebboobbbbo..',
    '..obobbbbbbbbbbbbbbbbbboobbdo...',
    '...oobbbbbbbbbbbbbbccbboobdo....',
    '....obbbbbbbllllllbbbbbbddo.....',
    '.....obbbllllllllllllbbddo......',
    '......oddlllllllllllldddo.......',
    '.......oodddllllllldddoo........',
    '.........ooooooooooooo..........',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
  ],

  // C++ / C# — boxy retro robot with antenna, dark visor screen, and chest dial
  robot: [
    '................................',
    '...............oo...............',
    '..............oggo..............',
    '..............oggo..............',
    '...............oo...............',
    '...............oo...............',
    '...............oo...............',
    '.......oooooooooooooooooo.......',
    '......obllllllllllllllllbo......',
    '......obboooooooooooooobbo......',
    '......obboeeeeeeeeeeeeobbo......',
    '....ooobboeaaweeeewaeeobbooo....',
    '...oAAobboeaaweeeewaaeobboAAo...',
    '...oAAobboeeeeeAAeeeeeobboAAo...',
    '...oAAobboooooooooooooobboAAo...',
    '....ooobdddddddddddddddbbooo....',
    '.......oooooooobboooooooo.......',
    '........obllllllllllllbo........',
    '.....ooobbbbbaaaaaabbbbbooo.....',
    '....obboobbbbaoggoabbbboobbo....',
    '....obboobbbbaaaaaabbbboobbo....',
    '....obboobbbllbbbbllbbboobbo....',
    '....obboobddddddddddddboobbo....',
    '.....ooo.oooooooooooooo.ooo.....',
    '..........obbo....obbo..........',
    '..........obbo....obbo..........',
    '.........oAAAo....oAAAo.........',
    '.........ooooo....ooooo.........',
    '................................',
    '................................',
    '................................',
    '................................',
  ],

  // Dragon (Mythical) — true winged dragon with curved horns, snout, spikes & flame tail
  dragon: [
    '................................',
    '................................',
    '.......oo........oo.............',
    '......oggo......oggo............',
    '.......oggo....oggo.............',
    '........ooobbbbooo..............',
    '.......oobllbbbbbooooo..........',
    '......obbbbbbbbbboaaaaoo........',
    '.....obweebbbbbaaoaaaaaoo.......',
    '....obbeebbbbbbboaaAAaaaoo......',
    '...obbbbbbbccbbboaaAAaaaoo......',
    '...obbbgggggbbbboaaaaaaaao......',
    '....ooddggggddoooaaaaaaao.......',
    '.....ooooooooobbboooooao........',
    '........oobllbbbbboo.oo.........',
    '.......obllbbllbbbbbo...........',
    '......obbllbbllbbbbbbo..........',
    '......obblllllllbbbbbo....oo....',
    '.....obbblllllllbbbbbbo..oggo...',
    '.....obbblllllllbbbbbbbo.ogao...',
    '.....obbblllllllbbbbbbbbo.oo....',
    '......obddlllllbbbbddddbo.oo....',
    '......obddoooooobbbddddboooo....',
    '.......obdo....obddoobddooo.....',
    '.......obdo....obdo..obdo.......',
    '......ogggo...ogggo..oooo.......',
    '......ooooo...ooooo.............',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
  ],

  // Unicorn (Easter Egg) — 4-legged side-profile unicorn with golden horn & rainbow mane
  unicorn: [
    '................................',
    '.....................ooo........',
    '....................oggo........',
    '...................ogao.........',
    '..................oggo..........',
    '...............oooogoo..........',
    '..............oAAAo.oboo........',
    '.............oaaaaobllbbbo......',
    '............oAAAAobbllbbweeo....',
    '...........oaaaaaobbbbbbeebo....',
    '...........oAAAAobbbbbbccbbo....',
    '...........oaaaobbbbbbbbbbbo....',
    '...........oAAobbbbbbbbbbboo....',
    '......oo..oaaobbbbbbbboooo......',
    '.....oaaao.ooobllbbbbbo.........',
    '....oAAAAaooobllbbbbbbo.........',
    '...oaaaaaaobbbbbbbbbbbbo........',
    '...oAAAAAaobbbbbbbbbbbbo........',
    '....oaaaaobbbbbbbbbdddbo........',
    '.....ooo..obbbbdddddddbo........',
    '..........obddoooooobddo........',
    '..........obdo......obdo........',
    '..........obdo......obdo........',
    '..........obdo......obdo........',
    '..........obdo......obdo........',
    '..........oggo......oggo........',
    '..........oooo......oooo........',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
  ],
}

/**
 * Simple mood overlays stamped onto custom 32x32 sprites so moods stay
 * expressive without distorting each species' unique silhouette.
 */
export function applyCustomMoodOverlay(grid: string[][], mood: Mood): void {
  const N = grid.length
  const put = (x: number, y: number, color: string) => {
    if (x >= 0 && y >= 0 && x < N && y < N) grid[y][x] = color
  }
  const stampHex = (rows: string[], x0: number, y0: number, map: Record<string, string>) => {
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const ch = row[x]
        const color = map[ch]
        if (color) put(x0 + x, y0 + y, color)
      }
    })
  }

  if (mood === 'happy') {
    // Floating pink heart (top-right) + warm yellow sparkle (top-left)
    stampHex(
      ['.pp.pp.', 'pPppPpp', 'ppppppp', '.ppppp.', '..ppp..', '...p...'],
      24,
      2,
      { p: '#F43F5E', P: '#FDA4AF' },
    )
    stampHex(
      ['..y..', '..y..', 'yyYyy', '..y..', '..y..'],
      2,
      4,
      { y: '#FACC15', Y: '#FEF9C3' },
    )
  } else if (mood === 'sleeping') {
    // Bold drifting Zz + sleepy pale crescent
    stampHex(
      ['ZZZZZ', '...Z.', '..Z..', '.Z...', 'ZZZZZ'],
      25,
      1,
      { Z: '#60A5FA' },
    )
    stampHex(
      ['zzzz', '..z.', '.z..', 'zzzz'],
      21,
      7,
      { z: '#93C5FD' },
    )
    stampHex(
      ['.mm.', 'm...', 'm...', 'm...', '.mm.'],
      2,
      2,
      { m: '#FDE047' },
    )
  } else if (mood === 'hyper') {
    // Electric lightning bolt (top-right) + fiery speed sparks (both sides)
    stampHex(
      ['...yy', '..yy.', '.yyyy', '...yy', '..yy.', '.y...'],
      26,
      1,
      { y: '#FACC15' },
    )
    stampHex(
      ['.o.', 'oYo', '.o.'],
      1,
      3,
      { o: '#FB923C', Y: '#FEF08A' },
    )
    stampHex(
      ['.r.', 'rYr', '.r.'],
      2,
      11,
      { r: '#EF4444', Y: '#FEF08A' },
    )
    stampHex(
      ['.o.', 'oYo', '.o.'],
      28,
      12,
      { o: '#FB923C', Y: '#FEF08A' },
    )
  } else if (mood === 'chill') {
    // Relaxed musical note ♪ (top-right) + calm teal wave sparkle (top-left)
    stampHex(
      ['..bbb', '..b.b', '..b..', '.bb..', 'bbb..', '.b...'],
      25,
      2,
      { b: '#38BDF8' },
    )
    stampHex(
      ['.tt.', 't..t'],
      2,
      6,
      { t: '#2DD4BF' },
    )
    stampHex(
      ['.t.', 't.t'],
      4,
      11,
      { t: '#5EEAD4' },
    )
  } else if (mood === 'ghost') {
    // Glowing cyan/white angel halo + twin rising soul wisps
    stampHex(
      ['..gggg..', '.gWWWWg.', '.g....g.', '..gggg..'],
      12,
      0,
      { g: '#38BDF8', W: '#E0F2FE' },
    )
    stampHex(
      ['.w.', 'www', '.w.', 'w..'],
      2,
      10,
      { w: '#CBD5E1' },
    )
    stampHex(
      ['.w.', 'www', '.w.', '..w'],
      27,
      12,
      { w: '#CBD5E1' },
    )
  } else if (mood === 'nightowl') {
    // Bright golden crescent moon (top-left) + steaming espresso mug (bottom-right)
    stampHex(
      ['..yyy.', '.yYY..', 'yY....', 'yY....', '.yYY..', '..yyy.'],
      1,
      1,
      { y: '#F59E0B', Y: '#FEF08A' },
    )
    stampHex(
      ['.s.s.', 's.s..', 'ooooo', 'owwwo', 'owwwo', 'ooooo'],
      25,
      19,
      { s: '#E2E8F0', o: '#334155', w: '#F8FAFC' },
    )
  }
}
