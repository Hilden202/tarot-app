// ==============================
// Tarot – domänmodell
// ==============================

export type Arcana = "Major" | "Minor";
export type Suit = "Cups" | "Stones" | "Swords" | "Wands";
export type Element = "Vatten" | "Jord" | "Luft" | "Eld";

export type TarotCardData = {
    id: string;
    shortName: string;
    fullTitle: string;
    number: number | null;
    arcana: Arcana;
    suit?: Suit;
    element: Element;
    keywords: string[];
    meaning: { sv: string; en: string };
    image: string;
};

// ==============================
// Tarotkort – komplett lek
// ==============================

export const tarotDeck: TarotCardData[] = [

    // ---------- Major Arcana ----------

    {
        id: "major-the-fool",
        shortName: "The Fool",
        fullTitle: "The Fool – 0",
        number: 0,
        arcana: "Major",
        element: "Luft",
        keywords: ["början", "frihet", "tillit", "språng", "potential"],
        meaning: {
            sv: "Ett första steg ut i det okända, med nyfikenhet nog att börja innan allt är klart.",
            en: "A first step into the unknown, with enough curiosity to begin before everything is certain."
        },
        image: "0_TheFool.png"
    },

    {
        id: "major-the-magician",
        shortName: "The Magician",
        fullTitle: "The Magician – I",
        number: 1,
        arcana: "Major",
        element: "Luft",
        keywords: ["vilja", "manifestation", "fokus", "skapande"],
        meaning: {
            sv: "Använd det du redan har för att ge en idé form. Fokus gör skillnad när möjligheterna är många.",
            en: "Use what is already at hand to give an idea shape. Focus matters when there are many possibilities."
        },
        image: "I_TheMagician.png"
    },

    {
        id: "major-the-high-priestess",
        shortName: "The High Priestess",
        fullTitle: "The High Priestess – II",
        number: 2,
        arcana: "Major",
        element: "Vatten",
        keywords: ["intuition", "inre visdom", "mysterium", "stillhet"],
        meaning: {
            sv: "Stillhet gör det lättare att urskilja en känsla som ännu inte fått ord.",
            en: "Stillness makes it easier to notice a feeling that has yet to find words."
        },
        image: "II_TheHighPriestess.png"
    },

    {
        id: "major-the-empress",
        shortName: "The Empress",
        fullTitle: "The Empress – III",
        number: 3,
        arcana: "Major",
        element: "Jord",
        keywords: ["näring", "kreativitet", "omsorg", "överflöd"],
        meaning: {
            sv: "Det som får omsorg får också växa. Lägg märke till vad som ger dig näring tillbaka.",
            en: "What receives care can grow. Notice what nourishes you in return."
        },
        image: "III_TheEmpress.png"
    },

    {
        id: "major-the-emperor",
        shortName: "The Emperor",
        fullTitle: "The Emperor – IV",
        number: 4,
        arcana: "Major",
        element: "Eld",
        keywords: ["struktur", "ledning", "stabilitet", "ansvar"],
        meaning: {
            sv: "En tydlig ram kan göra det lättare att handla. Se vilket ansvar som faktiskt är ditt.",
            en: "A clear structure can make action easier. Notice which responsibility is yours to carry."
        },
        image: "IV_TheEmperor.png"
    },

    {
        id: "major-the-hierophant",
        shortName: "The Hierophant",
        fullTitle: "The Hierophant – V",
        number: 5,
        arcana: "Major",
        element: "Jord",
        keywords: ["tradition", "värderingar", "lära", "andlig väg"],
        meaning: {
            sv: "En tradition kan ge stöd eller bli något att ompröva. Fråga vad du vill ta med dig vidare.",
            en: "A tradition can offer support or invite reconsideration. Ask what you want to carry forward."
        },
        image: "V_TheHierophant.png"
    },

    {
        id: "major-the-lovers",
        shortName: "The Lovers",
        fullTitle: "The Lovers – VI",
        number: 6,
        arcana: "Major",
        element: "Luft",
        keywords: ["val", "relation", "harmoni", "autenticitet"],
        meaning: {
            sv: "Ett viktigt val visar vilka värden du vill leva efter, särskilt när människor drar åt olika håll.",
            en: "An important choice reveals the values you want to live by, especially when people want different things."
        },
        image: "VI_TheLovers.png"
    },

    {
        id: "major-the-chariot",
        shortName: "The Chariot",
        fullTitle: "The Chariot – VII",
        number: 7,
        arcana: "Major",
        element: "Eld",
        keywords: ["driv", "kontroll", "framgång", "viljestyrka"],
        meaning: {
            sv: "Framåtrörelse kräver riktning. Samla motstridiga drivkrafter kring ett mål du själv valt.",
            en: "Moving forward takes direction. Bring opposing impulses together around a goal you chose."
        },
        image: "VII_TheChariot.png"
    },

    {
        id: "major-strength",
        shortName: "Strength",
        fullTitle: "Strength – VIII",
        number: 8,
        arcana: "Major",
        element: "Eld",
        keywords: ["mod", "inre styrka", "tålamod", "medkänsla"],
        meaning: {
            sv: "Styrka kan vara att ge en stark reaktion tid, så att du kan möta den med tålamod.",
            en: "Strength can mean giving a strong reaction time so you can meet it with patience."
        },
        image: "VIII_Strength.png"
    },

    {
        id: "major-the-hermit",
        shortName: "The Hermit",
        fullTitle: "The Hermit – IX",
        number: 9,
        arcana: "Major",
        element: "Jord",
        keywords: ["reflektion", "ensamhet", "sökande", "insikt"],
        meaning: {
            sv: "En stund för dig själv kan göra det lättare att höra vad du faktiskt tycker.",
            en: "Time alone can make it easier to hear what you actually think."
        },
        image: "IX_TheHermit.png"
    },

    {
        id: "major-wheel-of-fortune",
        shortName: "Wheel of Fortune",
        fullTitle: "Wheel of Fortune – X",
        number: 10,
        arcana: "Major",
        element: "Luft",
        keywords: ["cykler", "förändring", "öde", "timing"],
        meaning: {
            sv: "Ett skede håller på att vända. Se vilka möjligheter den nya rytmen öppnar.",
            en: "A cycle is turning. Notice what the change in rhythm makes possible."
        },
        image: "X_WheelOfFortune.png"
    },

    {
        id: "major-justice",
        shortName: "Justice",
        fullTitle: "Justice – XI",
        number: 11,
        arcana: "Major",
        element: "Luft",
        keywords: ["sanning", "balans", "ansvar", "klarhet"],
        meaning: {
            sv: "Väg in både vad som hände och vem som bär följderna. En rättvis bedömning kräver båda.",
            en: "Consider what happened and who bears the consequences. A fair judgment needs both."
        },
        image: "XI_Justice.png"
    },

    {
        id: "major-the-hanged-man",
        shortName: "The Hanged Man",
        fullTitle: "The Hanged Man – XII",
        number: 12,
        arcana: "Major",
        element: "Vatten",
        keywords: ["perspektiv", "uppoffring", "paus", "acceptans"],
        meaning: {
            sv: "En paus kan göra en låst situation synlig från en ny vinkel.",
            en: "A pause can reveal a new angle on a situation that feels stuck."
        },
        image: "XII_TheHangedMan.png"
    },

    {
        id: "major-death",
        shortName: "Death",
        fullTitle: "Death – XIII",
        number: 13,
        arcana: "Major",
        element: "Vatten",
        keywords: ["slut", "förvandling", "pånyttfödelse"],
        meaning: {
            sv: "Ett avslut förändrar vad som kan ta plats härnäst. Ge det som är över utrymme att ta slut.",
            en: "An ending changes what can come next. Give what has run its course room to end."
        },
        image: "XIII_Death_Veil.png"
    },

    {
        id: "major-Alchemy-Inner-Sun-Nocturne",
        shortName: "Alchemy",
        fullTitle: "Alchemy Inner Sun Nocturne – XIV",
        number: 14,
        arcana: "Major",
        element: "Eld",
        keywords: ["balans", "harmoni", "integration"],
        meaning: {
            sv: "Två olika krafter kan fungera tillsammans när du hittar en takt och ett sätt som passar båda.",
            en: "Two different forces can work together when you find a pace and approach that suit both."
        },
        image: "XIV_Alchemy_InnerSun_Nocturne.png"
    },

    {
        id: "major-the-devil",
        shortName: "The Devil",
        fullTitle: "The Devil – XV",
        number: 15,
        arcana: "Major",
        element: "Jord",
        keywords: ["bundenhet", "beroende", "skugga"],
        meaning: {
            sv: "Titta på vad som lockar dig att upprepa ett mönster, även när det börjat kosta mer än det ger.",
            en: "Look at what draws you back to a pattern, even when it has started to cost more than it gives."
        },
        image: "XV_TheDevil_MirrorOfDesire.png"
    },

    {
        id: "major-the-tower",
        shortName: "The Tower",
        fullTitle: "The Tower – XVI",
        number: 16,
        arcana: "Major",
        element: "Eld",
        keywords: ["kollaps", "sanning", "uppvaknande"],
        meaning: {
            sv: "När ett invant stöd faller bort syns det tydligare vad som faktiskt bar upp situationen.",
            en: "When familiar support gives way, it becomes clearer what was really holding things up."
        },
        image: "XVI_TheTower.png"
    },

    {
        id: "major-the-star",
        shortName: "The Star",
        fullTitle: "The Star – XVII",
        number: 17,
        arcana: "Major",
        element: "Luft",
        keywords: ["hopp", "läkning", "tro"],
        meaning: {
            sv: "Hoppet kan återvända i liten skala. Lägg märke till det som hjälper dig att återhämta dig.",
            en: "Hope can return on a small scale. Notice what helps you recover."
        },
        image: "XVII_TheStar.png"
    },

    {
        id: "major-the-moon",
        shortName: "The Moon",
        fullTitle: "The Moon – XVIII",
        number: 18,
        arcana: "Major",
        element: "Vatten",
        keywords: ["intuition", "illusion", "drömmar"],
        meaning: {
            sv: "I osäkerhet kan drömmar och farhågor färga samma intryck. Ge bilden tid att klarna.",
            en: "In uncertainty, dreams and fears can color the same impression. Give the picture time to clear."
        },
        image: "XVIII_TheMoon.png"
    },

    {
        id: "major-the-sun",
        shortName: "The Sun",
        fullTitle: "The Sun – XIX",
        number: 19,
        arcana: "Major",
        element: "Eld",
        keywords: ["glädje", "klarhet", "livskraft"],
        meaning: {
            sv: "Något blir lättare att se och uppskatta. Dela glädjen där den faktiskt finns.",
            en: "Something becomes easier to see and appreciate. Share the joy where you find it."
        },
        image: "XIX_TheSun.png"
    },

    {
        id: "major-the-aeon",
        shortName: "The Aeon",
        fullTitle: "The Aeon – XX",
        number: 20,
        arcana: "Major",
        element: "Luft",
        keywords: ["uppvaknande", "förlåtelse", "kallelse"],
        meaning: {
            sv: "Ett nytt perspektiv kan förändra hur du ser på det som varit och vad du känner dig kallad att göra.",
            en: "A new perspective can change how you see the past and what you feel called to do."
        },
        image: "XX_TheAeon.png"
    },

    {
        id: "major-the-universe",
        shortName: "The Universe",
        fullTitle: "The Universe – XXI",
        number: 21,
        arcana: "Major",
        element: "Jord",
        keywords: ["helhet", "fullbordan", "integration"],
        meaning: {
            sv: "En etapp är hel nog att avsluta. Se vad du lärt dig av att få delarna att hänga ihop.",
            en: "A stage is complete enough to close. Notice what you learned by bringing its parts together."
        },
        image: "XXI_TheUniverse.png"
    },

// ---------- Minor Arcana ----------

// ===== CUPS (Vatten) =====

    {
        id: "minor-ace-of-cups",
        shortName: "Ace of Cups",
        fullTitle: "Ace of Cups – In the North",
        number: 1,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["kärlek", "känsla", "öppning"],
        meaning: {
            sv: "En känslomässig öppning börjar med att ge plats åt något som redan rör sig i dig.",
            en: "An emotional opening begins by making room for something already stirring in you."
        },
        image: "1_AceOfCupsInTheNorth.png"
    },
    {
        id: "minor-two-of-cups",
        shortName: "Two of Cups",
        fullTitle: "Two of Cups – Love",
        number: 2,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["relation", "ömsesidighet"],
        meaning: {
            sv: "Ömsesidighet märks i vad båda ger, tar emot och vågar visa.",
            en: "Reciprocity shows in what both people give, receive, and dare to reveal."
        },
        image: "2_TwoOfCupsLove.png"
    },
    {
        id: "minor-three-of-cups",
        shortName: "Three of Cups",
        fullTitle: "Three of Cups – Overflowing",
        number: 3,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["glädje", "firande"],
        meaning: {
            sv: "Delad glädje och stöd kan växa när du låter andra vara med i det som betyder något.",
            en: "Shared joy and support can grow when you let others into what matters."
        },
        image: "3_ThreeOfCupsOverflowing.png"
    },
    {
        id: "minor-four-of-cups",
        shortName: "Four of Cups",
        fullTitle: "Four of Cups – Mixed Happiness",
        number: 4,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["ambivalens", "eftertanke"],
        meaning: {
            sv: "När inget riktigt lockar kan det vara värt att urskilja vad du faktiskt saknar.",
            en: "When little feels appealing, it may help to notice what you genuinely miss."
        },
        image: "4_FourOfCupsMixedHappiness.png"
    },
    {
        id: "minor-five-of-cups",
        shortName: "Five of Cups",
        fullTitle: "Five of Cups – Disappointment",
        number: 5,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["sorg", "förlust"],
        meaning: {
            sv: "Besvikelsen förtjänar att kännas. Allt som återstår blir lättare att se när den fått utrymme.",
            en: "Disappointment deserves to be felt. What remains becomes easier to see once it has had room."
        },
        image: "5_FiveOfCupsDisappointment.png"
    },
    {
        id: "minor-six-of-cups",
        shortName: "Six of Cups",
        fullTitle: "Six of Cups – Happiness",
        number: 6,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["nostalgi", "oskuldsfullhet"],
        meaning: {
            sv: "Ett varmt minne kan visa vilken sorts närhet eller enkelhet du längtar efter idag.",
            en: "A warm memory can reveal the kind of closeness or simplicity you long for today."
        },
        image: "6_SixOfCupsHappiness.png"
    },
    {
        id: "minor-seven-of-cups",
        shortName: "Seven of Cups",
        fullTitle: "Seven of Cups – Illusions",
        number: 7,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["förvirring", "val"],
        meaning: {
            sv: "Flera lockande bilder tävlar om din uppmärksamhet. Se vilken som har något verkligt bakom sig.",
            en: "Several appealing possibilities compete for your attention. Look for the one with substance behind it."
        },
        image: "7_SevenOfCupsIllusionsOfSuccess.png"
    },
    {
        id: "minor-eight-of-cups",
        shortName: "Eight of Cups",
        fullTitle: "Eight of Cups – Failure",
        number: 8,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["avståndstagande", "sökande"],
        meaning: {
            sv: "Att gå vidare kan börja när du erkänner att något du värderat har slutat ge dig det du behöver.",
            en: "Moving on can begin when you acknowledge that something you valued no longer gives you what you need."
        },
        image: "8_EightOfCupsFailure.png"
    },
    {
        id: "minor-nine-of-cups",
        shortName: "Nine of Cups",
        fullTitle: "Nine of Cups – Fortune",
        number: 9,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["tillfredsställelse", "lycka"],
        meaning: {
            sv: "Njut av det som redan är tillfredsställande och se vilken önskan som faktiskt har infriats.",
            en: "Enjoy what is already satisfying and notice which wish has actually been fulfilled."
        },
        image: "9_NineOfCupsFortune.png"
    },
    {
        id: "minor-ten-of-cups",
        shortName: "Ten of Cups",
        fullTitle: "Ten of Cups – Success",
        number: 10,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["harmoni", "fullbordan"],
        meaning: {
            sv: "Tillhörighet byggs av stunder då människor känner sig hemma med varandra.",
            en: "Belonging grows in moments when people feel at home with one another."
        },
        image: "10_TenOfCupsSuccess.png"
    },

    {
        id: "minor-daughter-of-cups",
        shortName: "Daughter of Cups",
        fullTitle: "Daughter of Cups – Brigid",
        number: 11,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["känslighet", "intuition"],
        meaning: {
            sv: "En oväntad känsla eller idé är värd att möta med nyfikenhet innan du bestämmer vad den betyder.",
            en: "An unexpected feeling or idea is worth meeting with curiosity before deciding what it means."
        },
        image: "11_DaughterOfCupsInTheNorthPrincessOfCupsBrigid.png"
    },
    {
        id: "minor-son-of-cups",
        shortName: "Son of Cups",
        fullTitle: "Son of Cups – Parsival",
        number: 12,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["idealism", "romantik"],
        meaning: {
            sv: "Låt en känsla visa riktningen och pröva sedan hur den kan ta form i en handling.",
            en: "Let a feeling point the way, then explore how it might become an action."
        },
        image: "12_SonOfCupsInTheNorthPrinceOfCupsParsival.png"
    },
    {
        id: "minor-mother-of-cups",
        shortName: "Mother of Cups",
        fullTitle: "Mother of Cups – Venus",
        number: 13,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["omsorg", "medkänsla"],
        meaning: {
            sv: "Lyhördhet hjälper dig att ta in en känsla och ge den utrymme med varsamhet.",
            en: "Sensitivity helps you take in a feeling and make room for it with care."
        },
        image: "13_MotherOfCupsInTheNorthQueenOfCupsVenusOfWillendorf.png"
    },
    {
        id: "minor-father-of-cups",
        shortName: "Father of Cups",
        fullTitle: "Father of Cups – Odin",
        number: 14,
        arcana: "Minor",
        suit: "Cups",
        element: "Vatten",
        keywords: ["emotionell mognad", "visdom"],
        meaning: {
            sv: "Känslomässig stadga gör det möjligt att vara närvarande också när andra känner starkt.",
            en: "Emotional steadiness makes it possible to remain present when others feel strongly."
        },
        image: "14_FatherOfCupsInTheNorthKingOfCupsOdin.png"
    },

    // ===== WANDS (Eld) =====

    {
        id: "minor-ace-of-wands",
        shortName: "Ace of Wands",
        fullTitle: "Ace of Wands – In the East",
        number: 1,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["inspiration", "impuls", "skaparkraft"],
        meaning: {
            sv: "En gnista har tänts. Ett litet konkret försök visar om den bär vidare.",
            en: "A spark has caught. A small, concrete attempt shows whether it can carry further."
        },
        image: "1_AceOfWandsInTheEast.png"
    },
    {
        id: "minor-two-of-wands",
        shortName: "Two of Wands",
        fullTitle: "Two of Wands – Dominion",
        number: 2,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["vilja", "riktning"],
        meaning: {
            sv: "Du har energi att gå vidare. Välj först vilken riktning som är värd den.",
            en: "You have energy to move forward. First choose the direction worth giving it to."
        },
        image: "2_TwoOfWandsDominion.png"
    },
    {
        id: "minor-three-of-wands",
        shortName: "Three of Wands",
        fullTitle: "Three of Wands – Virtue",
        number: 3,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["tillit", "framåtblick"],
        meaning: {
            sv: "Det du satt i rörelse ger en ny utsiktspunkt. Ta in vad som börjar svara tillbaka.",
            en: "What you set in motion gives you a new vantage point. Notice what starts to respond."
        },
        image: "3_ThreeOfWandsVirtue.png"
    },
    {
        id: "minor-four-of-wands",
        shortName: "Four of Wands",
        fullTitle: "Four of Wands – Perfection",
        number: 4,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["stabilitet", "grund"],
        meaning: {
            sv: "Stanna upp vid en gemensam milstolpe. Det som håller ihop förtjänar att uppmärksammas.",
            en: "Pause at a shared milestone. What is holding together deserves some attention."
        },
        image: "4_FourOfWandsPerfection.png"
    },
    {
        id: "minor-five-of-wands",
        shortName: "Five of Wands",
        fullTitle: "Five of Wands – Conflict",
        number: 5,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["friktion", "kamp"],
        meaning: {
            sv: "Friktion kan visa vad människor faktiskt vill. Skilj mellan livlig prövning och onödig kamp.",
            en: "Friction can reveal what people actually want. Distinguish lively testing from needless struggle."
        },
        image: "5_FiveOfWandsConflict.png"
    },
    {
        id: "minor-six-of-wands",
        shortName: "Six of Wands",
        fullTitle: "Six of Wands – Victory",
        number: 6,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["erkännande", "framgång"],
        meaning: {
            sv: "Ett framsteg blir synligt. Ta emot erkännandet och lägg märke till vad som gjorde det möjligt.",
            en: "Progress becomes visible. Accept the recognition and notice what made it possible."
        },
        image: "6_SixOfWandsVictory.png"
    },
    {
        id: "minor-seven-of-wands",
        shortName: "Seven of Wands",
        fullTitle: "Seven of Wands – Courage",
        number: 7,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["försvar", "integritet"],
        meaning: {
            sv: "Att försvara något kostar kraft. Välj vilken gräns du verkligen vill stå kvar vid.",
            en: "Defending something takes energy. Choose the boundary you genuinely want to hold."
        },
        image: "7_SevenOfWandsCourage.png"
    },
    {
        id: "minor-eight-of-wands",
        shortName: "Eight of Wands",
        fullTitle: "Eight of Wands – Swiftness",
        number: 8,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["rörelse", "tempo"],
        meaning: {
            sv: "När tempot stiger hjälper ett tydligt besked dig att ta vara på rörelsen.",
            en: "When the pace picks up, a clear message helps you make use of the momentum."
        },
        image: "8_EightOfWandsSwiftness.png"
    },
    {
        id: "minor-nine-of-wands",
        shortName: "Nine of Wands",
        fullTitle: "Nine of Wands – Power",
        number: 9,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["uthållighet", "styrka"],
        meaning: {
            sv: "Uthållighet kan behöva en paus. Lägg märke till var erfarenheten skyddar dig och var den gör dig vaksam.",
            en: "Endurance can need a pause. Notice where experience protects you and where it keeps you on guard."
        },
        image: "9_NineOfWandsPower.png"
    },
    {
        id: "minor-ten-of-wands",
        shortName: "Ten of Wands",
        fullTitle: "Ten of Wands – Oppression",
        number: 10,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["börda", "överansvar"],
        meaning: {
            sv: "Se vilka av bördorna du faktiskt behöver bära och vad som kan lämnas eller delas.",
            en: "Notice which burdens you truly need to carry and what could be set down or shared."
        },
        image: "10_TenOfWandsOppression.png"
    },

    {
        id: "minor-daughter-of-wands",
        shortName: "Daughter of Wands",
        fullTitle: "Daughter of Wands – Radha",
        number: 11,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["entusiasm", "utforskande"],
        meaning: {
            sv: "Leklust gör det lättare att pröva något du ännu inte kan. Börja med det som väcker din energi.",
            en: "Playfulness makes it easier to try what you have yet to learn. Start with what energizes you."
        },
        image: "11_DaughterOfWandsInTheEastPrincessOfWandsRadha.png"
    },
    {
        id: "minor-son-of-wands",
        shortName: "Son of Wands",
        fullTitle: "Son of Wands – Krishna",
        number: 12,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["driv", "vision"],
        meaning: {
            sv: "Entusiasm får saker i rörelse. Välj ett tydligt steg så att kraften får riktning.",
            en: "Enthusiasm gets things moving. Choose a clear step to give that energy direction."
        },
        image: "12_SonOfWandsInTheEastPrinceOfWandsKrishna.png"
    },
    {
        id: "minor-mother-of-wands",
        shortName: "Mother of Wands",
        fullTitle: "Mother of Wands – Kali",
        number: 13,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["kraft", "självsäkerhet"],
        meaning: {
            sv: "Värme och självtillit gör det lättare att ta plats och samtidigt ge andra plats.",
            en: "Warmth and self-trust help you take up space while making room for others."
        },
        image: "13_MotherOfWandsInTheEastQueenOfWandsKali.png"
    },
    {
        id: "minor-father-of-wands",
        shortName: "Father of Wands",
        fullTitle: "Father of Wands – Brahma",
        number: 14,
        arcana: "Minor",
        suit: "Wands",
        element: "Eld",
        keywords: ["ledarskap", "skapelse"],
        meaning: {
            sv: "En tydlig vision kan samla viljor. Den blir starkare när ledarskapet också tar ansvar för följderna.",
            en: "A clear vision can bring people together. It becomes stronger when leadership owns the consequences."
        },
        image: "14_FatherOfWandsInTheEastKingOfWandsBrahma.png"
    },

    // ===== STONES (Jord) =====

    {
        id: "minor-ace-of-stones",
        shortName: "Ace of Stones",
        fullTitle: "Ace of Stones – In the West",
        number: 1,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["potential", "materia"],
        meaning: {
            sv: "En praktisk möjlighet behöver en början du kan göra något med redan nu.",
            en: "A practical opportunity needs a starting point you can act on now."
        },
        image: "1_AceOfStonesInTheWest.png"
    },
    {
        id: "minor-two-of-stones",
        shortName: "Two of Stones",
        fullTitle: "Two of Stones – Harmony",
        number: 2,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["balans", "flöde"],
        meaning: {
            sv: "När flera saker kräver tid samtidigt hjälper det att se vad som faktiskt går att hålla i balans.",
            en: "When several things demand time at once, notice what you can realistically keep in balance."
        },
        image: "2_TwoOfStonesHarmony.png"
    },
    {
        id: "minor-three-of-stones",
        shortName: "Three of Stones",
        fullTitle: "Three of Stones – Work",
        number: 3,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["samverkan", "hantverk"],
        meaning: {
            sv: "Olika färdigheter kan skapa något hållbart när var och en får bidra med det den kan.",
            en: "Different skills can create something lasting when each person brings what they do well."
        },
        image: "3_ThreeOfStonesWork.png"
    },
    {
        id: "minor-four-of-stones",
        shortName: "Four of Stones",
        fullTitle: "Four of Stones – Power of the Earth",
        number: 4,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["kontroll", "trygghet"],
        meaning: {
            sv: "Att hålla i sina resurser kan ge trygghet. Se vad som fortfarande har utrymme att röra sig.",
            en: "Holding onto resources can offer security. Notice what still has room to move."
        },
        image: "4_FourOfStonesThePowerOfTheEarth.png"
    },
    {
        id: "minor-five-of-stones",
        shortName: "Five of Stones",
        fullTitle: "Five of Stones – Material Difficulty",
        number: 5,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["brist", "prövning"],
        meaning: {
            sv: "Brist blir lättare att bära när du ser vilken hjälp som finns nära och vad du faktiskt behöver.",
            en: "Scarcity becomes easier to bear when you notice nearby support and what you actually need."
        },
        image: "5_FiveOfStonesMaterialDifficulty.png"
    },
    {
        id: "minor-six-of-stones",
        shortName: "Six of Stones",
        fullTitle: "Six of Stones – Success",
        number: 6,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["belöning", "utbyte"],
        meaning: {
            sv: "Balansen mellan att ge och ta emot säger något om hur stödet fungerar i praktiken.",
            en: "The balance between giving and receiving says something about how support works in practice."
        },
        image: "6_SixOfStonesSuccess.png"
    },
    {
        id: "minor-seven-of-stones",
        shortName: "Seven of Stones",
        fullTitle: "Seven of Stones – Failure",
        number: 7,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["otålighet", "tvivel"],
        meaning: {
            sv: "Gör en avstämning innan du lägger in mer arbete. Vad har börjat växa och vad behöver tid?",
            en: "Take stock before putting in more work. What has begun to grow, and what needs time?"
        },
        image: "7_SevenOfStonesFailure.png"
    },
    {
        id: "minor-eight-of-stones",
        shortName: "Eight of Stones",
        fullTitle: "Eight of Stones – Knowledge",
        number: 8,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["förfining", "fokus"],
        meaning: {
            sv: "Färdighet växer genom små förbättringar. Lägg märke till vilken detalj som är värd nästa försök.",
            en: "Skill grows through small improvements. Notice which detail is worth the next attempt."
        },
        image: "8_EightOfStonesKnowledge.png"
    },
    {
        id: "minor-nine-of-stones",
        shortName: "Nine of Stones",
        fullTitle: "Nine of Stones – Material Gain",
        number: 9,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["självständighet", "överflöd"],
        meaning: {
            sv: "Det du byggt upp kan ge frihet i vardagen. Ge dig tid att märka vad arbetet har gjort möjligt.",
            en: "What you have built can offer everyday freedom. Take time to notice what the work has made possible."
        },
        image: "9_NineOfStonesMaterialGain.png"
    },
    {
        id: "minor-ten-of-stones",
        shortName: "Ten of Stones",
        fullTitle: "Ten of Stones – Richness",
        number: 10,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["arv", "stabilitet"],
        meaning: {
            sv: "Trygghet över tid byggs av sådant som flera kan dela, vårda och föra vidare.",
            en: "Lasting security grows from what people can share, care for, and pass on."
        },
        image: "10_TenOfStonesRichness.png"
    },

    {
        id: "minor-daughter-of-stones",
        shortName: "Daughter of Stones",
        fullTitle: "Daughter of Stones – Princess of Stones",
        number: 11,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["lärande", "tålamod"],
        meaning: {
            sv: "Ett konkret försök visar mer än en färdig plan när du fortfarande lär dig grunderna.",
            en: "A practical first attempt reveals more than a finished plan while you are still learning the basics."
        },
        image: "11_DaughterOfStonesInTheWestPrincessOfStones.png"
    },
    {
        id: "minor-son-of-stones",
        shortName: "Son of Stones",
        fullTitle: "Son of Stones – Prince of Stones",
        number: 12,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["ansvar", "uthållighet"],
        meaning: {
            sv: "Lugna, upprepade steg hjälper dig att bygga något som går att lita på.",
            en: "Steady, repeated steps help you build something you can rely on."
        },
        image: "12_SonOfStonesInTheWestPrinceOfStones.png"
    },
    {
        id: "minor-mother-of-stones",
        shortName: "Mother of Stones",
        fullTitle: "Mother of Stones – Queen of Stones",
        number: 13,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["trygghet", "närvaro"],
        meaning: {
            sv: "Omsorg kan vara praktisk. Se vilka behov som går att möta med det du redan har nära till hands.",
            en: "Care can be practical. See which needs you can meet with what is already close at hand."
        },
        image: "13_MotherOfStonesInTheWestQueenOfStones.png"
    },
    {
        id: "minor-father-of-stones",
        shortName: "Father of Stones",
        fullTitle: "Father of Stones – King of Stones",
        number: 14,
        arcana: "Minor",
        suit: "Stones",
        element: "Jord",
        keywords: ["auktoritet", "stabilitet"],
        meaning: {
            sv: "Stabilitet kommer av att förvalta resurser med tålamod och ta ansvar för det som ska hålla.",
            en: "Stability comes from managing resources patiently and taking responsibility for what must last."
        },
        image: "14_FatherOfStonesInTheWestKingOfStones.png"
    },

    // ===== SWORDS (Luft) =====

    {
        id: "minor-ace-of-swords",
        shortName: "Ace of Swords",
        fullTitle: "Ace of Swords – In the South",
        number: 1,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["klarhet", "sanning"],
        meaning: {
            sv: "En klar formulering kan skära igenom förvirringen. Börja med att säga vad du faktiskt ser.",
            en: "A clear statement can cut through confusion. Begin by naming what you actually see."
        },
        image: "1_AceOfSwordsInTheSouth.png"
    },
    {
        id: "minor-two-of-swords",
        shortName: "Two of Swords",
        fullTitle: "Two of Swords – Peace",
        number: 2,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["balans", "stillhet"],
        meaning: {
            sv: "När två alternativ känns låsta kan en saknad uppgift förändra hur du väger dem.",
            en: "When two options feel deadlocked, one missing piece of information can change how you weigh them."
        },
        image: "2_TwoOfSwordsPeace.png"
    },
    {
        id: "minor-three-of-swords",
        shortName: "Three of Swords",
        fullTitle: "Three of Swords – Mourning",
        number: 3,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["sorg", "smärta"],
        meaning: {
            sv: "En smärtsam insikt behöver erkännas innan du kan avgöra vad du vill göra med den.",
            en: "A painful insight needs acknowledgment before you can decide what to do with it."
        },
        image: "3_ThreeOfSwordsMourning.png"
    },
    {
        id: "minor-four-of-swords",
        shortName: "Four of Swords",
        fullTitle: "Four of Swords – Truce",
        number: 4,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["vila", "återhämtning"],
        meaning: {
            sv: "Vila kan ge tanken ett utrymme som ännu en ansträngning inte ger.",
            en: "Rest can give your mind a kind of space that another effort cannot."
        },
        image: "4_FourOfSwordsTruce.png"
    },
    {
        id: "minor-five-of-swords",
        shortName: "Five of Swords",
        fullTitle: "Five of Swords – Defeat",
        number: 5,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["förlust", "ego"],
        meaning: {
            sv: "En konflikt kan vinnas på ett sätt som lämnar något värdefullt bakom sig. Räkna in den kostnaden.",
            en: "A conflict can be won at the cost of something valuable. Count that cost."
        },
        image: "5_FiveOfSwordsDefeat.png"
    },
    {
        id: "minor-six-of-swords",
        shortName: "Six of Swords",
        fullTitle: "Six of Swords – Science",
        number: 6,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["analys", "övergång"],
        meaning: {
            sv: "En övergång kan börja innan allt är löst. Se vad du behöver bära med dig vidare.",
            en: "A transition can begin before everything is resolved. Notice what you need to carry forward."
        },
        image: "6_SixOfSwordsScience.png"
    },
    {
        id: "minor-seven-of-swords",
        shortName: "Seven of Swords",
        fullTitle: "Seven of Swords – Uselessness",
        number: 7,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["tvivel", "undvikande"],
        meaning: {
            sv: "En omväg kan vara klok. Se vad den skyddar och vad du behöver vara uppriktig med.",
            en: "An indirect route can be wise. Notice what it protects and where you need to be honest."
        },
        image: "7_SevenOfSwordsUselessness.png"
    },
    {
        id: "minor-eight-of-swords",
        shortName: "Eight of Swords",
        fullTitle: "Eight of Swords – Interference",
        number: 8,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["begränsning", "mental låsning"],
        meaning: {
            sv: "Skilj mellan gränsen som faktiskt finns och den som vuxit fram i tanken.",
            en: "Distinguish the boundary that exists from the one that has grown in your thinking."
        },
        image: "8_EightOfSwordsInterference.png"
    },
    {
        id: "minor-nine-of-swords",
        shortName: "Nine of Swords",
        fullTitle: "Nine of Swords – Cruelty",
        number: 9,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["ångest", "oro"],
        meaning: {
            sv: "Oro kan göra ett problem större under tystnad. Sätt ord på det som faktiskt går att undersöka.",
            en: "Worry can enlarge a problem in silence. Name what you can actually examine."
        },
        image: "9_NineOfSwordsCruelty.png"
    },
    {
        id: "minor-ten-of-swords",
        shortName: "Ten of Swords",
        fullTitle: "Ten of Swords – Ruin",
        number: 10,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["kollaps", "slutpunkt"],
        meaning: {
            sv: "När en väg har nått sitt slut kan det ge klarhet att sluta kräva mer av den.",
            en: "When a path has come to an end, clarity can come from asking no more of it."
        },
        image: "10_TenOfSwordsRuin.png"
    },

    {
        id: "minor-daughter-of-swords",
        shortName: "Daughter of Swords",
        fullTitle: "Daughter of Swords – Princess of Swords",
        number: 11,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["nyfikenhet", "skärpa"],
        meaning: {
            sv: "Nyfikenhet och skarpa frågor avslöjar detaljer. Ge dig tid att lyssna på det svar du får.",
            en: "Curiosity and sharp questions uncover details. Give yourself time to listen to the answer."
        },
        image: "11_DaughterOfSwordsInTheSouthPrincessOfSwords.png"
    },
    {
        id: "minor-son-of-swords",
        shortName: "Son of Swords",
        fullTitle: "Son of Swords – Prince of Swords",
        number: 12,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["intellekt", "snabbhet"],
        meaning: {
            sv: "En snabb tanke kan ge kraft att handla. Kontrollera vilket problem den egentligen löser.",
            en: "A quick insight can fuel action. Check which problem it actually solves."
        },
        image: "12_SonOfSwordsInTheSouthPrinceOfSwordsOsiris.png"
    },
    {
        id: "minor-mother-of-swords",
        shortName: "Mother of Swords",
        fullTitle: "Mother of Swords – Queen of Swords",
        number: 13,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["klarhet", "ärlighet"],
        meaning: {
            sv: "Klarhet och urskillning hjälper dig att sätta en gräns utan att förlora nyanserna.",
            en: "Clarity and discernment help you set a boundary without losing nuance."
        },
        image: "13_MotherOfSwordsInTheSouthQueenOfSwordsNut.png"
    },
    {
        id: "minor-father-of-swords",
        shortName: "Father of Swords",
        fullTitle: "Father of Swords – King of Swords",
        number: 14,
        arcana: "Minor",
        suit: "Swords",
        element: "Luft",
        keywords: ["auktoritet", "logik"],
        meaning: {
            sv: "Ett tydligt beslut mår bra av både principer och en öppen blick för fakta.",
            en: "A clear decision benefits from both principles and an openness to the facts."
        },
        image: "14_FatherOfSwordsInTheSouthKingOfSwordsRa.png"
    },

];
