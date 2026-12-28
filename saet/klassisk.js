SAET.push({
  id: 'klassisk', navn: 'Klassisk',
  farver: {
    w: { f: '#fffaf0', s: '#2b2a3a', a: '#2b2a3a' },
    b: { f: '#463f63', s: '#1c1a28', a: '#f4e3bd' }
  },
  brikker: (() => {
    const fod = '<path d="M23 91h54v-6q0-7-9-8H32q-9 1-9 8z"/>';
    return {
      p: '<path d="M40 45h20l-3 6q2 16 11 26H32q9-10 11-26z"/><circle cx="50" cy="33" r="14"/>' + fod,
      r: '<path d="M27 18h12v8h6v-8h10v8h6v-8h12v20l-9 7 3 32H33l3-32-9-7z"/><path class="l" d="M37 46h26"/>' + fod,
      n: '<path d="M33 77C33 62 48 57 47 46C40 52 35 52 30 57C24 61 17 55 20 48L31 30C32 24 35 20 38 18L37 8L48 15C67 16 77 34 74 77Z"/><path class="l" d="M57 24C66 33 68 50 66 68"/><circle class="a" cx="39" cy="32" r="3.5"/>' + fod,
      b: '<path d="M42 52h16l-2 6q2 11 10 19H34q8-8 10-19z"/><path d="M50 19C67 30 69 44 58 53H42C31 44 33 30 50 19Z"/><circle cx="50" cy="14" r="5.5"/><path class="l" d="M50 30v15M43 37h14"/>' + fod,
      q: '<path d="M22 28L36 44L38 20L50 42L62 20L64 44L78 28L68 62H32Z"/><path d="M32 62h36l-2 6 4 9H30l4-9z"/><circle cx="22" cy="25" r="5"/><circle cx="38" cy="17" r="5"/><circle cx="62" cy="17" r="5"/><circle cx="78" cy="25" r="5"/>' + fod,
      k: '<path d="M46 5h8v7h7v8h-7v12h-8V20h-7v-8h7z"/><path d="M50 36C58 23 81 27 79 43C78 53 68 57 67 66H33C32 57 22 53 21 43C19 27 42 23 50 36Z"/><path d="M33 66h34l3 11H30z"/><path class="l" d="M50 38v26"/>' + fod
    };
  })()
});
