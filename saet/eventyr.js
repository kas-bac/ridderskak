// Hvid er riddere, sort er drager. Formerne (tårn, hestehoved, spids hat, krone) går igen, så brikkerne kan kendes.
SAET.push({
  id: 'eventyr', navn: 'Riddere og drager',
  farver: {
    w: { f: '#dfe6ee', s: '#2b2a3a', a: '#c8372d' },
    b: { f: '#3f7d4e', s: '#16301f', a: '#f0b429' }
  },
  brikker: (() => {
    const fod = '<path class="a" d="M25 93h50v-5q0-5-7-6H32q-7 1-7 6z"/>';
    const oejne = (y, d) => `<g fill="#ffe27a"><ellipse cx="${50 - d}" cy="${y}" rx="6" ry="6.5"/><ellipse cx="${50 + d}" cy="${y}" rx="6" ry="6.5"/></g><g fill="#16301f" stroke="none"><ellipse cx="${50 - d}" cy="${y}" rx="2" ry="4.5"/><ellipse cx="${50 + d}" cy="${y}" rx="2" ry="4.5"/></g>`;
    const drage = '<path d="M32 82q2-14 18-14t18 14z"/><path d="M29 48C29 32 71 32 71 48C73 58 64 62 62 70C60 80 40 80 38 70C36 62 27 58 29 48Z"/><path class="l" d="M45 70v1M55 70v1"/>' + oejne(52, 11);
    const ansigt = '<path fill="#f3c9a0" d="M35 40h30v14a15 15 0 0 1-30 0z"/><g fill="#2b2a3a" stroke="none"><circle cx="44" cy="51" r="2.6"/><circle cx="56" cy="51" r="2.6"/></g>';
    const krop = '<path d="M28 82q2-18 22-18t22 18z"/>';
    return {
      w: {
        p: krop + '<path d="M34 66V46a16 16 0 0 1 32 0v20z"/><path fill="#2b2a3a" d="M40 47h20v6H40z"/><path class="l" d="M50 53v11"/><path class="a" d="M50 30q0-12 13-12-2 10-13 12z"/>' + fod,
        r: '<path class="a" d="M50 15V4l15 5-15 5z"/><path d="M27 20h12v8h6v-8h10v8h6v-8h12v19l-8 7 3 36H32l3-36-8-7z"/><path fill="#7a5230" d="M42 82V69a8 8 0 0 1 16 0v13z"/><path fill="#2b2a3a" d="M47 47h6v8h-6z"/>' + fod,
        n: '<path class="a" d="M46 15C58 1 72 8 80 22C72 20 66 21 60 25Z"/><path d="M33 82C33 64 48 58 47 47C40 53 35 53 30 58C24 62 17 56 20 49L31 31C32 25 35 21 38 19L37 9L48 16C67 17 77 36 74 82Z"/><path class="a" d="M44 60Q58 66 74 60L74 72Q56 78 36 71Z"/><circle cx="39" cy="34" r="3" fill="#2b2a3a"/>' + fod,
        b: krop + ansigt + '<path fill="#fffaf0" d="M34 55q8 5 16 1 8 4 16-1l-5 17-11 10-11-10z"/><path fill="#3a62a8" d="M52 4L67 39H33Z"/><path fill="#3a62a8" d="M26 42q24-9 48 0-24 8-48 0z"/><circle cx="50" cy="26" r="3.5" fill="#f0b429"/>' + fod,
        q: '<path fill="#a8552a" d="M30 70C24 34 40 28 50 28S76 34 70 70Z"/>' + krop + ansigt + '<path class="l" d="M45 59q5 4 10 0"/><path fill="#f0b429" d="M30 40L25 14L38 26L50 9L62 26L75 14L70 40Z"/><circle class="a" cx="50" cy="32" r="3.5"/>' + fod,
        k: krop + ansigt + '<path fill="#7a5230" d="M33 53q8 6 17 3 9 3 17-3 1 25-17 25T33 53z"/><path fill="#f0b429" d="M31 41V20l9 8h20l9-8v21z"/><path fill="#f0b429" d="M47 27v-7h-6v-6h6V6h6v8h6v6h-6v7z"/><circle class="a" cx="50" cy="35" r="3"/>' + fod
      },
      b: {
        p: '<path d="M50 20C68 20 75 52 72 67C68 86 32 86 28 67C25 52 32 20 50 20Z"/><path fill="#f4e3bd" d="M27 58l8 7 8-8 7 8 8-8 7 8 8-7C74 88 26 88 27 58z"/><path fill="#f4e3bd" d="M34 33C40 14 60 14 66 33l-8-5-8 6-8-6z"/>' + oejne(46, 9) + fod,
        r: '<path class="a" d="M50 22C40 14 48 9 49 2C59 8 60 16 50 22Z"/><path d="M27 20h12v8h6v-8h10v8h6v-8h12v19l-8 7 3 36H32l3-36-8-7z"/><path fill="#16301f" d="M41 82V68a9 9 0 0 1 18 0v14z"/><path class="a" d="M50 82c-9-5-4-10 0-17 5 7 8 12 0 17z"/><path class="a" d="M43 47h5v7h-5zM52 47h5v7h-5z"/>' + fod,
        n: '<path class="a" d="M50 14l12-7 0 11 12-1-4 11 11 4-8 8 8 8-9 5 6 10H60Z"/><path d="M33 82C33 64 48 60 47 50C38 56 26 58 19 55C13 51 14 44 20 41L33 29C35 22 40 18 48 16C67 17 75 36 72 82Z"/><path d="M40 21L36 5L51 16Z"/><path class="l" d="M20 49q10 2 18-4M52 74q8-4 17 0M54 63q6-3 14 0"/><ellipse cx="42" cy="32" rx="5" ry="5" fill="#ffe27a"/><ellipse cx="41" cy="32" rx="1.8" ry="3.6" fill="#16301f" stroke="none"/>' + fod,
        b: drage + '<path fill="#6b3f8f" d="M52 4L67 38H33Z"/><path fill="#6b3f8f" d="M24 42q26-10 52 0-26 7-52 0z"/><circle class="a" cx="50" cy="25" r="3.5"/>' + fod,
        q: '<path d="M30 48L14 40L28 62ZM70 48L86 40L72 62Z"/>' + drage + '<path class="a" d="M30 40L25 14L38 26L50 9L62 26L75 14L70 40Z"/><circle cx="50" cy="32" r="3.5" fill="#c8372d"/><path class="l" d="M31 46l-5-3M69 46l5-3"/>' + fod,
        k: '<path fill="#f4e3bd" d="M32 44C16 42 12 28 16 14C22 28 28 32 38 34ZM68 44C84 42 88 28 84 14C78 28 72 32 62 34Z"/>' + drage + '<path class="a" d="M31 41V22l9 7h20l9-7v19z"/><path class="a" d="M47 28v-7h-6v-6h6V7h6v8h6v6h-6v7z"/><circle cx="50" cy="35" r="3" fill="#c8372d"/>' + fod
      }
    };
  })()
});
