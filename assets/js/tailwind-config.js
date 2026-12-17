// Bender ehf — Tailwind litakerfi og letur
// Grænn og kolsvartur sóttir úr lógói Bender; "paper" og "rule" eru hlutlausir
// pappírstónar svo grænn liturinn sé bara notaður sem áhersla.

tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#28AB4A', // fyllilitur, alltaf með dökkum texta ofan á
          deep: '#167A3A',    // texti, hlekkir og áherslur ofan á ljósu
          light: '#EAF7EE',
        },
        ink: {
          DEFAULT: '#221F20',
          soft: '#55504F',
        },
        paper: '#F4F2EC',     // ljós pappírstónn fyrir víxlandi kafla
        rule: '#DEDAD0',      // þunnar línur og rammar
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
      },
    },
  },
};
