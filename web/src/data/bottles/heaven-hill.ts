import { LAW, type Bottle } from './types';
const B = 'https://heavenhilldistillery.com/';
const m = 'Heaven Hill';
const KSB = 'Kentucky straight bourbon';
const credit = 'Photo courtesy of Heaven Hill Brands';
export default [
  {
    slug: 'elijah-craig-small-batch', id: 'aec27b61', name: 'Elijah Craig Small Batch', maker: m, style: KSB,
    proof: '94', proofNum: 94, age: '8 to 12 years, per the maker', grain: 'Not listed on the maker\'s page',
    desc: 'Elijah Craig Small Batch is a 94 proof Kentucky bourbon that Heaven Hill lists at eight to twelve years old. Its flavor, its name and similar bottles.',
    quick: 'Elijah Craig Small Batch is a Kentucky straight bourbon at 94 proof from Heaven Hill in Bardstown. The distillery\'s page gives its age as eight to twelve years. It is named for the Reverend Elijah Craig, an early Kentucky distiller. The maker describes vanilla bean, sweet fruit, mint, smoke and nutmeg.',
    sections: [
      ['How old is Elijah Craig Small Batch?', 'Heaven Hill lists eight to twelve years on its website. The front label on the bottle in the photo here doesn\'t show an age, so the range is the maker\'s word and isn\'t a printed guarantee. If the exact number matters to you, the age-stated bottles in the line are the 18 and 23-year-old single barrels.'],
      ['Did Elijah Craig invent bourbon?', 'Heaven Hill credits him as the first distiller to age whiskey in charred oak barrels, and the label carries the year 1789. Early records are thin and historians argue about who came first. What is certain is that charred new oak became the rule: a whiskey can\'t be called bourbon in the United States without it.'],
      ['How does small batch differ from barrel proof?', 'The Small Batch is always 94 proof. Elijah Craig Barrel Proof skips the water, so its strength is different with each release and always much higher. There is a Toasted Barrel version too, at the same 94 proof as this one. If you are building a set, those three show what strength and wood each do to one brand.'],
    ],
    notes: 'The maker lists vanilla bean, sweet fruit and fresh mint on the nose. The palate is warm and woody with spice, smoke and nutmeg, and the finish is long, sweet and a little toasty.',
    similar: [
      ['evan-williams-black', 'A lighter bourbon from the same distillery at 86 proof.'],
      ['elijah-craig-18', 'The single barrel at eighteen years and 90 proof.'],
      ['knob-creek-9', 'Nine years old with the age on the label, at 100 proof.'],
    ],
    faqs: [
      ['What proof is Elijah Craig Small Batch?', '94 proof, 47 percent alcohol by volume.'],
      ['Who makes Elijah Craig?', 'Heaven Hill, the family-owned distiller in Bardstown, Kentucky. It also makes Evan Williams, Larceny, Henry McKenna and Rittenhouse.'],
      ['What cocktail does the maker suggest?', 'An Old Fashioned: two ounces of bourbon, a quarter ounce of simple syrup and three dashes of bitters, with an orange swath and a cherry if you like one.'],
    ],
    sources: [['Elijah Craig Small Batch, maker page', B + 'elijah-craig-small-batch.php'], ['Elijah Craig 18, maker page', B + 'elijah-craig-single-barrel18.php'], ['Elijah Craig Barrel Proof, maker page', B + 'elijah-craig-barrel-proof.php'], LAW.types],
    photo: { file: 'elijah-craig-small-batch.webp', alt: 'A bottle of Elijah Craig Small Batch bourbon with a dark cork top and gold lettering', credit },
  },
  {
    slug: 'elijah-craig-18', id: '8b7365df', name: 'Elijah Craig 18 Year Single Barrel', maker: m, style: KSB + ', single barrel',
    proof: '90', proofNum: 90, age: '18 years', grain: 'Not listed on the maker\'s page',
    desc: 'Elijah Craig 18 is an eighteen-year-old single barrel bourbon at 90 proof from Heaven Hill. What that much oak does, its flavor and what to compare it with.',
    quick: 'Elijah Craig 18 is a Kentucky straight bourbon aged eighteen years and bottled from one barrel at a time at 90 proof. Heaven Hill counts it among the oldest bourbon barrels in Kentucky. The maker describes aged oak, spiced vanilla, mint and chocolate, then honey, nuts and char, with vanilla and pepper at the end.',
    sections: [
      ['Is eighteen years too long for bourbon?', 'It can be. Bourbon ages in new charred oak, which gives up its flavor far faster than the used barrels common in Scotch. After enough summers a barrel can turn bitter and dry. The ones that survive to eighteen are the ones that didn\'t. That is a reason to sell them as single barrels: each has to be good by itself, because there is nothing to blend it with.'],
      ['Why is it only 90 proof?', 'Heaven Hill doesn\'t explain the choice. In practice a lower proof keeps the oak and the alcohol from piling on top of each other. It also means the barrel gives more bottles, which matters when so much of the whiskey has evaporated. For anyone who wants to taste old oak clearly, 90 proof makes it easy.'],
      ['How should you serve it?', 'Heaven Hill\'s recipe card for this one is a single word: neat. Give it a few minutes in the glass before the first sip. If it seems tight or woody, a few drops of water will open it up, and you won\'t need more at this strength.'],
    ],
    notes: 'The maker lists aged oak, spiced vanilla, mint and chocolate on the nose. The palate is nutty and semisweet with honey, toasted wood and char. The finish is lively, then lingers with vanilla and pepper.',
    similar: [
      ['elijah-craig-small-batch', 'The younger, blended bottle at 94 proof.'],
      ['knob-creek-12', 'Twelve years old at 100 proof, for less oak and more heat.'],
      ['henry-mckenna-10', 'A single barrel from the same distillery at ten years and 100 proof.'],
    ],
    faqs: [
      ['Is there an older Elijah Craig?', 'Yes. Heaven Hill also lists a 23-year-old single barrel. It is made in much smaller amounts.'],
      ['Are all bottles of Elijah Craig 18 the same?', 'No. Each comes from one barrel. The age and proof are the same, and the flavor moves a little from cask to cask.'],
      ['What proof is Elijah Craig 18?', '90 proof, 45 percent alcohol by volume.'],
    ],
    sources: [['Elijah Craig 18, maker page', B + 'elijah-craig-single-barrel18.php'], ['Elijah Craig Small Batch, maker page', B + 'elijah-craig-small-batch.php'], LAW.types],
    photo: { file: 'elijah-craig-18.webp', alt: 'A bottle of Elijah Craig 18 Year single barrel bourbon with a blue band and the number 18', credit },
  },
  {
    slug: 'larceny', id: '76e468f9', name: 'Larceny Small Batch', maker: m, style: KSB + ', wheated',
    proof: '92', proofNum: 92, age: 'No age statement', grain: 'Wheated (percentages not on the maker\'s page)',
    desc: 'Larceny is a 92 proof wheated bourbon from Heaven Hill, tied to the Old Fitzgerald story. Its flavor, what the key means and similar wheated bourbons.',
    quick: 'Larceny is a wheated Kentucky straight bourbon at 92 proof from Heaven Hill. Wheat replaces rye in the recipe, and the maker says it uses more wheat than any competitor. The barrels are picked for what it calls a six-year-old taste profile. It describes fresh bread, toffee, caramel and honey.',
    sections: [
      ['What does Larceny have to do with Old Fitzgerald?', 'They share a style and a legend, and the legend is printed on the bottle. John E. Fitzgerald, the label says, was a Treasury agent who held the keys to the rickhouses and let himself in at night to steal from the best barrels. That explains the name, the key and the line that reads "stolen by." Both brands are wheated bourbons from Heaven Hill. Old Fitzgerald is now sold as a bonded decanter series, and Larceny is the regular shelf bottle.'],
      ['Is Larceny six years old?', 'The maker\'s words are a six-year-old taste profile, which describes a target. There is no age statement on the bottle in the photo, so you can\'t read it as a promise that everything inside is six. Heaven Hill says it takes a limited number of barrels from specific floors of the rickhouse to reach that flavor.'],
      ["How does it compare with Maker's Mark and Weller?", "On paper all three are close: wheated, no age statement, and within two points of each other in proof. Maker's and Weller Special Reserve are 90 and Larceny is 92. Heaven Hill's claim is about the grain, that it has more wheat than the others. In the maker's own notes Larceny leans toward bread and butterscotch, where Maker's talks about cherry and Weller about honey."],
    ],
    notes: 'The maker lists fresh bread, toffee and butterscotch on the nose, buttery caramel and honey with a rich texture on the palate, and a long finish that is gently sweet and savory.',
    similar: [
      ['makers-mark', 'Wheated at 90 proof with soft red winter wheat.'],
      ['weller-special-reserve', 'The Buffalo Trace wheated bourbon at 90 proof.'],
      ['green-river-wheated', 'Wheated at 90 proof, with 21 percent wheat printed on the page.'],
    ],
    faqs: [
      ['Is there a barrel proof Larceny?', 'Yes. Larceny Barrel Proof is a separate release, much stronger, with a proof that changes each time.'],
      ['What proof is Larceny?', '92 proof, 46 percent alcohol by volume.'],
      ['What does the maker mix with it?', 'A Kentucky Mule: two ounces of Larceny, three ounces of ginger beer, half an ounce of lime juice, and lime and mint on top.'],
    ],
    sources: [['Larceny, maker page', B + 'larceny-bourbon.php'], ["Maker's Mark, maker page", 'https://www.makersmark.com/bourbons/makers-mark'], ['Weller Special Reserve, distillery page', 'https://www.buffalotracedistillery.com/our-brands/w-l-weller/w-l-weller-special-reserve/']],
    photo: { file: 'larceny.webp', alt: 'A bottle of Larceny Small Batch bourbon with a copper key in a black keyhole on a cream label', credit },
  },
  {
    slug: 'henry-mckenna-10', id: '255df63d', name: 'Henry McKenna 10 Year', maker: m, style: KSB + ', bottled in bond, single barrel',
    proof: '100', proofNum: 100, age: '10 years', grain: 'Not listed on the maker\'s page',
    desc: 'Henry McKenna 10 is a bonded single barrel bourbon, ten years old and 100 proof. What each word on the label guarantees and which bottles are similar.',
    quick: 'Henry McKenna 10 Year is a single barrel Kentucky bourbon, bottled in bond at 100 proof by Heaven Hill. The maker counts it as one of the longest aged bonded whiskeys you can buy, at 40 Kentucky seasons in the barrel. It describes vanilla, caramel and oak, then honey and sharp spice.',
    sections: [
      ['Why is the label worth reading closely?', 'It makes three promises at once. Ten years means nothing in the bottle is younger. Single barrel means it came from one cask. Bottled in bond means one distillery, one distilling season, only water added, and exactly 100 proof. Few bourbons stack all three, and each can be checked against the label.'],
      ['Who was Henry McKenna?', 'An Irish immigrant who came to Kentucky with a family whiskey recipe and changed it to suit the grain he found there. Heaven Hill owns the name today. The bourbon in the bottle is Heaven Hill\'s, made in the same tradition as its other bonded whiskeys, of which it says it makes more than anyone else in the country.'],
      ['Why do people disagree about it?', 'Because every bottle is a different barrel. After ten years two casks from the same season can be a long way apart, and there is no blending to pull them together. If you read a glowing review and a poor one, both people may be right about the bottle they had. Note the barrel number from yours if you want to find a sister bottle.'],
    ],
    notes: 'The maker lists vanilla, caramel, oak and a light herbal note on the nose. The palate is smooth oak, sharp spice and honey, and the finish is long, sweet and spicy.',
    similar: [
      ['eh-taylor-single-barrel', 'Bonded and a single barrel too, with no age on the label.'],
      ['knob-creek-9', 'Nine years old at the same 100 proof, blended.'],
      ['eagle-rare-10', 'The same ten years at 90 proof.'],
    ],
    faqs: [
      ['What proof is Henry McKenna 10?', '100 proof. The bond requires it.'],
      ['What are 40 seasons?', 'Ten years of four seasons each. Heat pushes whiskey into the wood and cold draws it back, so distillers like to count that way.'],
      ['What does bottled in bond require?', 'One distiller, one distillery, one season, at least four years in wooden containers, and bottling at 100 proof with nothing but water added.'],
    ],
    sources: [['Henry McKenna Single Barrel, maker page', B + 'henry-mckenna-single-barrel.php'], LAW.bib, LAW.age],
    photo: { file: 'henry-mckenna-10.webp', alt: 'A bottle of Henry McKenna 10 Year single barrel bourbon with a green label and green neck strip', credit },
  },
  {
    slug: 'rittenhouse-rye', id: '0251afbb', name: 'Rittenhouse Rye', maker: m, style: 'Straight rye whiskey, bottled in bond',
    proof: '100', proofNum: 100, age: '4 years on the maker\'s page, 6 on the newer label', grain: 'Rye, corn and malted barley (percentages not published)',
    desc: 'Rittenhouse is a 100 proof bonded rye from Heaven Hill with roots in Philadelphia. Its age, its flavor, why bartenders use it and similar ryes.',
    quick: 'Rittenhouse is a straight rye whisky bottled in bond at 100 proof by Heaven Hill. The brand began in Philadelphia in 1934 and is named for Rittenhouse Square. It is a bartender\'s standard for rye cocktails. The maker describes dried fruit, toffee, cocoa, citrus and cinnamon with a maple-like spice.',
    sections: [
      ['Is Rittenhouse four or six years old?', 'You may see both. Heaven Hill\'s page for the brand says four years old. The bottle photo Heaven Hill supplies for the press has a label that reads aged 6 years. That suggests the label changed and the page hasn\'t caught up, though the maker doesn\'t say so. Look at the bottle in front of you, and log the one you have.'],
      ['Why do bartenders like it?', 'Strength, mostly. At 100 proof the whiskey still tastes like itself after vermouth, sugar or ice. Heaven Hill makes the same case, saying the bond gives a drink a foundation that doesn\'t get lost. Rye spice does the rest in a Manhattan or an Old Fashioned.'],
      ['What is Pennsylvania-style rye?', 'Rye was the main grain where Scots-Irish settlers farmed in Pennsylvania and Maryland, so that is what they distilled. Rittenhouse was started by the Continental Distilling Corporation of Philadelphia after Prohibition. It was called Rittenhouse Square until 1948, when the company dropped the second word and brought it back as a four-year-old bonded rye. It is made in Kentucky now.'],
    ],
    notes: 'The maker lists dried fruit, toffee and sweet peppers on the nose. The palate is cocoa, citrus, cinnamon, nutmeg and vanilla, and the finish has a lingering, maple-like spice.',
    similar: [
      ['sazerac-rye', 'A 90 proof rye built around its own cocktail.'],
      ['new-riff-rye', 'Also bonded at 100 proof, with a recipe that is all rye.'],
      ['michters-rye', 'A single barrel rye at 84.8 proof for sipping.'],
    ],
    faqs: [
      ['Is Rittenhouse a high rye whiskey?', 'The maker doesn\'t publish the percentages. It does say corn adds sweetness and barley adds a bit of toast, so it isn\'t made from rye alone.'],
      ['Who makes Rittenhouse?', 'Heaven Hill, in Kentucky. The brand itself came from Philadelphia.'],
      ['What proof is Rittenhouse?', '100 proof, 50 percent alcohol, as every bonded whiskey must be.'],
    ],
    sources: [['Rittenhouse Rye, maker page', B + 'rittenhouse-rye.php'], LAW.bib],
    photo: { file: 'rittenhouse-rye.webp', alt: 'A bottle of Rittenhouse Rye with a dark red diamond label reading 100 proof and aged 6 years', credit },
  },
  {
    slug: 'evan-williams-black', id: '4864e0c6', name: 'Evan Williams Black Label', maker: m, style: KSB,
    proof: '86', proofNum: 86, age: 'No age statement', grain: 'Not listed on the maker\'s page',
    desc: 'Evan Williams Black is an 86 proof Kentucky straight bourbon from Heaven Hill. Who Evan Williams was, how the bourbon tastes and what to try next.',
    quick: 'Evan Williams Black Label is a Kentucky straight bourbon at 86 proof from Heaven Hill. The maker says it is the second largest selling Kentucky straight bourbon in the world. It is named for the man who opened what the maker calls Kentucky\'s first commercial distillery, in 1783. Expect vanilla, mint, caramel and oak.',
    sections: [
      ['Who was Evan Williams?', 'According to Heaven Hill, he opened the first commercial distillery in Kentucky in 1783, on the bank of the Ohio River in what is now Louisville. The bourbon with his name is distilled a few blocks from that spot. A related bottle, Evan Williams 1783 Small Batch, takes its name from the year.'],
      ['How does it compare with Jim Beam?', 'The proof is the first difference. Evan Williams Black is 86 and Jim Beam white label is 80, so there is a little more flavor and a little more heat. Jim Beam gives its age as four years and publishes its recipe. Evan Williams does neither on its product page. Both are straight bourbons, which sets the same legal floor under each of them.'],
      ['What is it good for?', 'Mixing without worrying about it. Heaven Hill\'s own suggestion is a Mint Julep: two and a half ounces of bourbon and half an ounce of simple syrup over cracked ice, with mint in the glass and on top. The mint in the maker\'s tasting notes makes that a natural fit. It also does well with ginger ale or cola.'],
    ],
    notes: 'The maker lists a light nose of deep vanilla and mint, then oak, brown sugar and caramel, with a medium to long finish.',
    similar: [
      ['elijah-craig-small-batch', 'The step up from the same distillery, at 94 proof.'],
      ['jim-beam-black', 'Seven years old and 90 proof with a published recipe.'],
      ['buffalo-trace', 'A 90 proof bourbon with no stated age.'],
    ],
    faqs: [
      ['Is Evan Williams Black the same as the white label?', 'No. The white label is the bottled in bond version at 100 proof. Black is 86.'],
      ['How old is Evan Williams Black?', 'The bottle gives no age. With no age on the label, federal rules mean the bourbon is at least four years old.'],
      ['Who makes Evan Williams?', 'Heaven Hill, which has been owned by the Shapira family since it was founded in 1935.'],
    ],
    sources: [['Evan Williams Black, maker page', B + 'evan-williams-bourbon.php'], ['Jim Beam, maker page', 'https://www.jimbeam.com/en-us/bourbons/jim-beam'], LAW.age],
    photo: { file: 'evan-williams-black.webp', alt: 'A bottle of Evan Williams Black Label bourbon with a black label and white lettering', credit },
  },
  {
    slug: 'bernheim-original', id: '6f5c8955', name: 'Bernheim Original Wheat Whiskey', maker: m, style: 'Kentucky straight wheat whiskey',
    proof: '90', proofNum: 90, age: '7 years', grain: 'Mostly wheat (at least 51% by law, exact figure not on the page)',
    desc: 'Bernheim Original is a seven-year-old Kentucky wheat whiskey at 90 proof. How wheat whiskey differs from wheated bourbon, its flavor and what to compare.',
    quick: 'Bernheim Original is a Kentucky straight wheat whiskey aged seven years and bottled at 90 proof by Heaven Hill. It is a wheat whiskey, which is a different thing from a wheated bourbon. The maker calls it the first new style of American whiskey since Prohibition and describes vanilla, honey, toffee and berries.',
    sections: [
      ['What is the difference between wheat whiskey and wheated bourbon?', 'Which grain leads. Bourbon has to be at least 51 percent corn, and a wheated bourbon uses wheat as the second grain. A wheat whiskey turns that over: wheat is at least 51 percent and corn moves to the back. Weller, Maker\'s Mark and Larceny are all wheated bourbons. Bernheim isn\'t a bourbon at all.', 'Everything else is familiar. It ages in new charred oak, and to be called straight it needs two years there. This one gets seven.'],
      ['Why is it called Bernheim?', 'For the Bernheim Distillery in Louisville, just west of downtown, which Heaven Hill runs today. The company calls it the only heritage distillery that makes every major style of American whiskey. Bernheim ages in open rickhouses for the full seven years, and the front label on the bottle says small batch as well as the age.'],
      ['Who is it for?', 'Someone who finds rye too sharp, or who already likes wheated bourbon and wants to see where the idea ends up. The maker describes it as mellow. With wheat in the lead there is very little spice from the grain, so most of what you taste past the honey is the barrel.'],
    ],
    notes: 'The maker lists a mildly sweet nose with vanilla and honey, a palate of toffee, berries and spice, and an elegant, warm finish of toasted oak.',
    similar: [
      ['larceny', 'A wheated bourbon from the same distillery at 92 proof.'],
      ['makers-mark', 'Wheated bourbon at 90 proof, with corn as the main grain.'],
      ['green-river-wheated', 'A 90 proof wheated bourbon with 21 percent wheat.'],
    ],
    faqs: [
      ['Is Bernheim a bourbon?', 'No. Wheat is the main grain, so it is a wheat whiskey. Bourbon has to be mostly corn.'],
      ['How old is Bernheim Original?', 'Seven years, and the age is on the label.'],
      ['What can you make with it?', 'The maker suggests a Bee\'s Knees with two ounces of Bernheim, ginger liqueur, honey syrup and lime.'],
    ],
    sources: [['Bernheim Original, maker page', B + 'bernheim-straight-wheat-whiskey.php'], LAW.types],
    photo: { file: 'bernheim-original.webp', alt: 'A bottle of Bernheim Original wheat whiskey with a wooden stopper and a wheat stalk on the glass', credit },
  },
] satisfies Bottle[];
