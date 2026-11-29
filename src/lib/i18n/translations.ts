export type Lang = 'sv' | 'en';

type ElementKey = 'fire' | 'water' | 'earth' | 'air';

type TranslationSchema = {
	layout: {
		localStorageNotice: string;
	};

	page: {
		title: string;
		intro: string;
		questionLabel: string;
		questionSourceLabel: string;
		customQuestion: string;
		suggestedQuestion: string;
		questionPlaceholder: string;
		drawButton: (count: number) => string;
		resetButton: string;
		cardCountLabel: (count: number) => string;
		flipHint: (count: number) => string;
		progress: (flipped: number, total: number) => string;
		modeLabel: string;
		modeHint: string;
		readingLoading: string;
		modeSoft: string;
		modeDirect: string;
		deckButton: string;
	};

	deck: {
		title: string;
		wipNote: string;
		cardCount: (count: number) => string;
		backButton: string;
		modal: {
			keywords: string;
			element: string;
		};
		sections: {
			major: string;
			cups: string;
			wands: string;
			swords: string;
			stones: string;
		};
	};

	elements: Record<ElementKey, string>;

	elementMap: Record<string, ElementKey>;

	keywordMap: Record<string, string>;

	questions: {
		1: string[];
		2: string[];
		3: string[];
	};

	scroll: {
		title: string;
		hint: string;
	};

	prompt: {
		interpretationHeader: string;
		header: string;
		copy: string;
		copied: string;
		disclaimer: {
			base: string;
			soft: string;
			direct: string;
		};

		title: string;
		questionIntro: string;
		cardsIntro: (count: number) => string;

		frames: {
			one: string;
			two: string;
			three: string;
		};

		directFrames: {
			one: string;
			two: string;
			three: string;
		};

		tone: string;
		directTone: string;
		summary: string;
	};
};

export const translations: Record<Lang, TranslationSchema> = {
	sv: {
		layout: {
			localStorageNotice: 'Den här appen använder lokal lagring för att fungera korrekt.'
		},
		page: {
			title: 'Tarotläggning',
			intro:
				'Ställ en fråga, dra dina kort och få en reflekterande tolkning direkt. Ingen spådom – bara ett nytt perspektiv.',
			questionLabel: 'Din fråga:',
			questionSourceLabel: 'Hur vill du välja fråga?',
			customQuestion: 'Skriv egen fråga',
			suggestedQuestion: 'Bläddra bland frågor',
			questionPlaceholder: 'Vad vill du få vägledning kring just nu?',
			drawButton: (count: number) => `Dra ${count} kort`,
			resetButton: 'Ny dragning',

			cardCountLabel: (count: number) => (count === 1 ? '1 kort' : `${count} kort`),

			flipHint: (count: number) =>
				count === 1 ? 'Tryck på kortet för att vända det' : 'Tryck på korten för att vända dem',
			progress: (flipped: number, total: number) => `${flipped} av ${total} vända`,
			modeLabel: 'Välj hur du vill få din tolkning',
			modeHint: 'Välj en mjuk, reflekterande tolkning eller ett rakare svar på din fråga.',
			readingLoading: 'Tolkar korten…',
			modeSoft: 'Mjuk tolkning',
			modeDirect: 'Rakt svar',
			deckButton: 'Kortlek'
		},
		deck: {
			title: 'Kortlek',
			wipNote: 'Kortleken är fortfarande under utveckling, men du kan redan utforska korten och deras betydelser.',
			cardCount: (count: number) => `Antal kort: ${count}`,
			backButton: 'Tillbaka',
			modal: {
				keywords: 'Nyckelord',
				element: 'Element'
			},
			sections: {
				major: 'Major Arcana',
				cups: 'Bägare',
				wands: 'Stavar',
				swords: 'Svärd',
				stones: 'Stenar'
			}
		},
		elements: {
			fire: 'Eld',
			water: 'Vatten',
			earth: 'Jord',
			air: 'Luft'
		},
		elementMap: {
			Eld: 'fire',
			Vatten: 'water',
			Jord: 'earth',
			Luft: 'air'
		},
		keywordMap: {},
		questions: {
			1: [
				'Vad är kärnan i situationen just nu?',
				'Vad behöver jag förstå djupare?',
				'Vilken energi präglar detta ögonblick?'
			],
			2: [
				'Vad stöttar mig och vad håller mig tillbaka?',
				'Vad är inre påverkan och vad är yttre påverkan?',
				'Vad vill jag och vad behöver jag?'
			],
			3: [
				'Dåtid – Nutid – Framtid',
				'Situation – Utmaning – Vägledning',
				'Vad är synligt – Vad är dolt – Vad håller på att ta form'
			]
		},
		scroll: {
			title: 'En fråga att utforska',
			hint: 'Svep eller bläddra, tryck för att välja'
		},
		prompt: {
			interpretationHeader: 'Din tolkning',
			header: 'Tarotprompt – redo att kopiera',
			copy: 'Kopiera',
			copied: 'Kopierad ✓',
			disclaimer: {
				base: 'Frågan och tolkningen skapas av dig. Verktyget hjälper endast till att formulera en strukturerad tarot-prompt för reflektion eller vidare tolkning.',
				soft: 'En reflekterande tolkning baserad på korten. Ta till dig det som känns relevant och låt resten passera.',
				direct:
					'Denna tolkning ger en tydlig riktning baserad på korten. Den är inte absolut sanning, men den undviker inte att ge ett konkret svar.'
			},

			title: 'Tarotläggning – tolkning önskas',
			questionIntro: 'Jag har ställt följande fråga:',
			cardsIntro: (count: number) => `Jag drog ${count} tarotkort:`,

			frames: {
				one: `Tolka detta kort som ett övergripande budskap kopplat till frågan.
Fokusera på insikt, riktning och medvetenhet snarare än detaljer eller förutsägelser.`,

				two: 'Om frågan har två tydliga delar, tolka ett kort per del i dragordning. Vid en öppen fråga, visa hur båda korten belyser frågan tillsammans.',
				three: 'Om frågan har tre tydliga delar, tolka ett kort per del i dragordning. Vid en öppen fråga, beskriv en röd tråd genom korten som tar fasta på frågan.'
			},

			directFrames: {
				one: `Ge ett rakt budskap kopplat till frågan. Undvik tolkningar som blir för öppna – vad pekar detta tydligt på?`,

				two: `Svara på frågans tydliga delar med ett kort per del. Vid en öppen fråga, ge ett konkret svar som bygger på samspelet mellan korten.`,

				three: `Svara på frågans tre delar i dragordning om de är tydliga. Vid en öppen fråga, ge ett rakt svar som knyter ihop de tre korten.`
			},

			tone: 'Tolkningen ska vara reflekterande, jordnära och stödjande – inte förutsägande eller absolut.',

			directTone: 'Var tydlig, konkret och något utmanande. Undvik fluff och vaga formuleringar.',

			summary: 'Avsluta med en kort sammanfattning av kärnbudskapet.'
		}
	},

	en: {
		layout: {
			localStorageNotice: 'This app uses local storage to function properly.'
		},
		page: {
			title: 'Tarot Reading',
			intro:
				'Ask a question, draw your cards and get a reflective interpretation instantly. No predictions — just a new perspective.',
			questionLabel: 'Your question:',
			questionSourceLabel: 'How would you like to choose a question?',
			customQuestion: 'Write your own',
			suggestedQuestion: 'Browse questions',
			questionPlaceholder: 'What would you like guidance on right now?',
			drawButton: (count: number) => `Draw ${count} cards`,
			resetButton: 'New reading',

			cardCountLabel: (count: number) => (count === 1 ? '1 card' : `${count} cards`),

			flipHint: (count: number) =>
				count === 1 ? 'Tap the card to reveal it' : 'Tap the cards to reveal them',
			progress: (flipped: number, total: number) => `${flipped} of ${total} revealed`,
			modeLabel: 'Choose your reading style',
			modeHint: 'Choose a gentle, reflective reading or a more direct answer to your question.',
			readingLoading: 'Reading the cards…',
			modeSoft: 'Gentle reading',
			modeDirect: 'Direct answer',
			deckButton: 'Deck'
		},
		deck: {
			title: 'Deck',
			wipNote: 'The deck is still evolving, but you can already explore the cards and their meanings.',
			cardCount: (count: number) => `Number of cards: ${count}`,
			backButton: 'Back',
			modal: {
				keywords: 'Keywords',
				element: 'Element'
			},
			sections: {
				major: 'Major Arcana',
				cups: 'Cups',
				wands: 'Wands',
				swords: 'Swords',
				stones: 'Stones'
			}
		},
		elements: {
			fire: 'Fire',
			water: 'Water',
			earth: 'Earth',
			air: 'Air'
		},
		elementMap: {
			Eld: 'fire',
			Vatten: 'water',
			Jord: 'earth',
			Luft: 'air'
		},
		keywordMap: {
			acceptans: 'acceptance',
			ambivalens: 'ambivalence',
			analys: 'analysis',
			'andlig väg': 'spiritual path',
			ansvar: 'responsibility',
			arv: 'inheritance',
			autenticitet: 'authenticity',
			auktoritet: 'authority',
			avståndstagande: 'withdrawal',
			balans: 'balance',
			belöning: 'reward',
			beroende: 'dependency',
			begränsning: 'limitation',
			brist: 'lack',
			bundenhet: 'bondage',
			börda: 'burden',
			början: 'beginning',
			cykler: 'cycles',
			driv: 'drive',
			drömmar: 'dreams',
			ego: 'ego',
			'emotionell mognad': 'emotional maturity',
			ensamhet: 'solitude',
			entusiasm: 'enthusiasm',
			erkännande: 'recognition',
			eftertanke: 'reflection',
			firande: 'celebration',
			flöde: 'flow',
			fokus: 'focus',
			frihet: 'freedom',
			friktion: 'friction',
			fullbordan: 'completion',
			förfining: 'refinement',
			förlust: 'loss',
			förlåtelse: 'forgiveness',
			försvar: 'defense',
			förvandling: 'transformation',
			förvirring: 'confusion',
			förändring: 'change',
			framgång: 'success',
			framåtblick: 'foresight',
			glädje: 'joy',
			grund: 'foundation',
			hantverk: 'craft',
			harmoni: 'harmony',
			helhet: 'wholeness',
			hopp: 'hope',
			idealism: 'idealism',
			illusion: 'illusion',
			impuls: 'impulse',
			'inre visdom': 'inner wisdom',
			'inre styrka': 'inner strength',
			insikt: 'insight',
			inspiration: 'inspiration',
			integration: 'integration',
			integritet: 'integrity',
			intellekt: 'intellect',
			intuition: 'intuition',
			kamp: 'struggle',
			kallelse: 'calling',
			klarhet: 'clarity',
			kollaps: 'collapse',
			kontroll: 'control',
			kraft: 'power',
			kreativitet: 'creativity',
			känsla: 'feeling',
			känslighet: 'sensitivity',
			kärlek: 'love',
			ledarskap: 'leadership',
			ledning: 'leadership',
			livskraft: 'vitality',
			logik: 'logic',
			lycka: 'happiness',
			läkning: 'healing',
			lärande: 'learning',
			lära: 'teaching',
			manifestation: 'manifestation',
			materia: 'matter',
			medkänsla: 'compassion',
			'mental låsning': 'mental block',
			mod: 'courage',
			mysterium: 'mystery',
			nostalgi: 'nostalgia',
			nyfikenhet: 'curiosity',
			näring: 'nourishment',
			närvaro: 'presence',
			omsorg: 'care',
			oro: 'worry',
			oskuldsfullhet: 'innocence',
			otålighet: 'impatience',
			paus: 'pause',
			perspektiv: 'perspective',
			potential: 'potential',
			prövning: 'trial',
			pånyttfödelse: 'rebirth',
			reflektion: 'reflection',
			relation: 'relationship',
			riktning: 'direction',
			romantik: 'romance',
			rörelse: 'movement',
			samverkan: 'collaboration',
			sanning: 'truth',
			självständighet: 'independence',
			självsäkerhet: 'confidence',
			skapande: 'creation',
			skaparkraft: 'creative force',
			skapelse: 'creation',
			skugga: 'shadow',
			skärpa: 'sharpness',
			snabbhet: 'speed',
			slut: 'ending',
			slutpunkt: 'endpoint',
			smärta: 'pain',
			sorg: 'grief',
			språng: 'leap',
			stabilitet: 'stability',
			stillhet: 'stillness',
			struktur: 'structure',
			styrka: 'strength',
			sökande: 'seeking',
			tillit: 'trust',
			tillfredsställelse: 'satisfaction',
			tempo: 'pace',
			timing: 'timing',
			tradition: 'tradition',
			tro: 'faith',
			trygghet: 'security',
			tvivel: 'doubt',
			tålamod: 'patience',
			undvikande: 'avoidance',
			uppoffring: 'sacrifice',
			uppvaknande: 'awakening',
			utforskande: 'exploration',
			uthållighet: 'endurance',
			utbyte: 'exchange',
			val: 'choice',
			visdom: 'wisdom',
			vila: 'rest',
			vilja: 'will',
			viljestyrka: 'willpower',
			vision: 'vision',
			värderingar: 'values',
			återhämtning: 'recovery',
			ångest: 'anxiety',
			ärlighet: 'honesty',
			öde: 'fate',
			ömsesidighet: 'mutuality',
			öppning: 'opening',
			överansvar: 'over-responsibility',
			överflöd: 'abundance',
			övergång: 'transition'
		},
		questions: {
			1: [
				'What is the core of this situation right now?',
				'What needs deeper understanding?',
				'What energy defines this moment?'
			],
			2: [
				'What supports me and what holds me back?',
				'What is internal influence and what is external influence?',
				'What do I want and what do I need?'
			],
			3: [
				'Past – Present – Future',
				'Situation – Challenge – Guidance',
				'What is visible – What is hidden – What is emerging'
			]
		},
		scroll: {
			title: 'Choose a thread to follow',
			hint: 'Swipe or turn, tap to choose'
		},
		prompt: {
			interpretationHeader: 'Your interpretation',
			header: 'Tarot prompt – ready to copy',
			copy: 'Copy',
			copied: 'Copied ✓',
			disclaimer: {
				base: 'The question and interpretation are created by you. The tool only helps structure a tarot prompt for reflection or further interpretation.',
				soft: 'This interpretation is meant for reflection. Take what resonates and leave the rest.',
				direct:
					'This interpretation offers a clear direction based on the cards. It is not absolute truth, but it does not avoid giving a concrete answer.'
			},

			title: 'Tarot reading – interpretation requested',

			questionIntro: 'I asked the following question:',

			cardsIntro: (count: number) => `I drew ${count} tarot card${count > 1 ? 's' : ''}:`,

			frames: {
				one: `Interpret this card as an overall message connected to the question.
Focus on insight, direction and awareness rather than detailed predictions.`,

				two: 'If the question has two clear parts, read one card for each part in draw order. For an open question, show how both cards illuminate it together.',
				three: 'If the question has three clear parts, read one card for each part in draw order. For an open question, describe a thread through the cards that addresses it.'
			},

			directFrames: {
				one: `Give a clear and direct message connected to the question. Avoid overly open interpretation — what does this clearly point to?`,

				two: `Answer clear parts of the question with one card per part. For an open question, give a concrete answer based on how the cards relate.`,

				three: `Answer three clear parts in draw order when the question has them. For an open question, give a direct answer that connects the three cards.`
			},

			tone: 'The interpretation should be reflective, grounded and supportive — not predictive or absolute.',

			directTone: 'Be clear, concrete and slightly challenging. Avoid fluff and vague language.',

			summary: 'End with a short summary of the core message.'
		}
	}
};
