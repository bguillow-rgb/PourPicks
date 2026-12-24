// Titles run 51 to 60 characters, which is what Google shows without cutting
// or rewriting. Takes the first ending that lands in range, else the longest
// that fits under 60.
export function bottleTitle(name: string, grain: string): string {
  const mash = /\d+%/.test(grain) && !/exact/.test(grain);
  const endings = [
    ...(mash ? ['Mash Bill, Proof, Age and Similar Bottles', 'Mash Bill, Proof and Similar Bottles', 'Mash Bill, Proof, Age and Taste', 'Mash Bill, Proof and Taste'] : []),
    'Proof, Age, Taste and Similar Bottles to Compare',
    'Proof, Age, Taste and Similar Bottles',
    'Proof, Taste and Similar Bottles',
    'Proof, Age and Similar Bottles',
    'Proof, Age, Taste and More',
    'Proof, Age and Taste',
    'Proof and Taste',
  ].map((e) => `${name}: ${e}`);
  return endings.find((t) => t.length >= 51 && t.length <= 60)
    ?? endings.filter((t) => t.length <= 60).sort((a, b) => b.length - a.length)[0]
    ?? name;
}
