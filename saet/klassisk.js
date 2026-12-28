SAET.push({
  id: 'klassisk', navn: 'Klassisk',
  lys: 'vandret', // drejet træ: lyset falder fra venstre
  farver: {
    w: { f: '#f3dfb4', s: '#5a3a1c', a: '#5a3a1c' },
    b: { f: '#5b3326', s: '#1d0f0b', a: '#e9c98d' }
  },
  brikker: (() => {
    const fod = '<path d="M27 82h46q1 4 5 6H22q4-2 5-6z"/><path d="M18 91q0-4 5-4h54q5 0 5 4v2q0 4-32 4t-32-4z"/><path class="lys" d="M24 90q1-1.500 6-1.500h9q-9 .5-15 1.500zM30 83.500h8l-3 2.500h-8z"/>';
    const krave = (y, b) => `<path d="M${50 - b} ${y}h${2 * b}q3 0 3 2.500t-3 2.500H${50 - b}q-3 0-3-2.500t3-2.500z"/><path class="lys" d="M${50 - b} ${y + 1}h${b * .7}l-1 1.600H${50 - b}z"/>`;
    const krop = (y, t) => `<path d="M${50 - t} ${y}h${2 * t}Q${50 + t + 1} 70 70 82H30Q${50 - t - 1} 70 ${50 - t} ${y}z"/><path class="lys" d="M${50 - t + 3} ${y + 2}h${t * .5}Q${50 - t + 5} 70 38 80h-4Q${50 - t + 3} 70 ${50 - t + 3} ${y + 2}z"/>`;
    return {
      p: krop(50, 8) + '<circle cx="50" cy="32" r="15"/><ellipse class="lys" cx="44" cy="26" rx="4.500" ry="6" transform="rotate(35 44 26)"/>' + krave(46, 13) + fod,
      r: krop(46, 14) + '<path d="M26 16h12v8h7v-8h10v8h7v-8h12v21q-3 7-9 8H35q-6-1-9-8z"/><path class="lys" d="M29 19h4v18l4 5q-7-1-8-6z"/><path class="l" stroke-width="1.600" d="M27 34q23 5 46 0"/>' + krave(45, 17) + fod,
      n: '<path d="M31 82C31 64 48 58 47 46C40 52 35 53 30 58C23 63 14 56 18 48L31 29C32 23 35 19 38 17L37 5L49 13C71 14 81 36 75 82Z"/><path class="skyg" d="M75 82C81 36 71 14 49 13 66 24 70 48 60 82Z"/><path class="l" d="M52 17Q72 24 72 62M60 26l6-5M65 34l7-4M68 43l7-2M70 52l6-1"/><path class="lys" d="M24 46L36 28q3-5 7-7-2 8-7 13L27 48z"/><circle class="a" cx="39" cy="31" r="3.600"/><circle cx="23" cy="51" r="1.600" class="a"/><path class="l" stroke-width="1.800" d="M20 57q6 0 10-4"/>' + fod,
      b: krop(52, 9) + '<path d="M50 16C69 29 71 43 60 51H40C29 43 31 29 50 16Z"/><path class="lys" d="M45 23q-10 9-9 20 2-11 12-20z"/><path class="l" stroke-width="3" d="M55 24L48 36"/><circle cx="50" cy="12" r="5.500"/><circle class="lys" cx="48.500" cy="10.500" r="1.800"/>' + krave(49, 14) + fod,
      q: krop(54, 10) + '<path d="M20 26L35 40L37 18L50 36L63 18L65 40L80 26L68 53H32Z"/><path class="lys" d="M26 34l10 9 1-12 3 18h-5z"/><circle cx="20" cy="23" r="4.800"/><circle cx="37" cy="15" r="4.800"/><circle cx="63" cy="15" r="4.800"/><circle cx="80" cy="23" r="4.800"/><g class="lys"><circle cx="18.700" cy="21.700" r="1.500"/><circle cx="35.700" cy="13.700" r="1.500"/><circle cx="61.700" cy="13.700" r="1.500"/><circle cx="78.700" cy="21.700" r="1.500"/></g>' + krave(52, 18) + fod,
      k: krop(58, 11) + '<path d="M46 3h8v7h7v8h-7v10h-8V18h-7v-8h7z"/><path d="M50 32C58 20 82 23 80 40C79 49 69 52 68 57H32C31 52 21 49 20 40C18 23 42 20 50 32Z"/><path class="lys" d="M26 40q-1-11 9-13-6 7-3 18-5-1-6-5z"/><path class="l" d="M50 34v22"/>' + krave(55, 18) + fod
    };
  })()
});
