# Malayalam Alphabet

Learn to read and write Malayalam (മലയാളം അക്ഷരമാല): all 15 vowels, 36 consonants and 5 chillu letters, each with how it sounds, an example word and its meaning. See every vowel sign on any consonant, practise writing on a tracing pad, and test yourself with a quiz. Made for children of Malayali families in the Gulf and for adult learners.

**Live demo:** https://itsmefaijas.github.io/malayalam-alphabet/

## Features

- Letters grouped as vowels (സ്വരങ്ങൾ), consonants (വ്യഞ്ജനങ്ങൾ) and chillu (ചില്ലക്ഷരങ്ങൾ)
- Example word and English meaning for every letter; listen with your device's Malayalam voice when it has one
- Vowel-sign table for any consonant (ക കാ കി കീ … ക്)
- Writing pad that traces over a large grey letter (finger, mouse or pen)
- Quiz: letter → sound or sound → letter, with streaks and best score saved
- 24 common joined letters (കൂട്ടക്ഷരങ്ങൾ) such as ക്ക, ന്റ, ക്ഷ, each with a word
- Read words: 24 picture words; tap one to see it split into letters and signs (പൂ = പ + ൂ)
- Malayalam numbers ൧–൧൦ with their words
- Quiz on chillu, joined letters and picture words too; letters you get right are ticked on the chart
- Writing pad: hide the guide letter, choose the pen size, and print a practice sheet to trace on paper

## Use the data

```js
const Alphabet = require('./alphabet.js');
Alphabet.signRow('ക').map(s => s.text).join(' '); // 'ക കാ കി കീ കു …'
```

## Run locally

Open `index.html`. Tests: `node --test`.

## License

MIT © Faijas · AutoTechServe
