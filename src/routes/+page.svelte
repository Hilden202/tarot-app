<script lang="ts">
	import TarotCard from '$lib/components/TarotCard.svelte';
	import TarotInterpretation from '$lib/components/TarotInterpretation.svelte';
	import TarotScroll from '$lib/components/TarotScroll.svelte';
	import { tarotDeck } from '$lib/data/tarotDeck';
	import Button from '$lib/components/Button.svelte';
	import type { TarotCardData } from '$lib/data/tarotDeck';
	import { base } from '$app/paths';
	import { language } from '$lib/stores/language';
	import { translations } from '$lib/i18n/translations';
	import { interpretTarot } from '$lib/api/tarot';
	import { onMount } from 'svelte';
	import TarotPrompt from '$lib/components/TarotPrompt.svelte';
	import { goto } from '$app/navigation';
	import { preloadCardBackImage } from '$lib/images/cardBack';
	import { createTarotSession, tarotSession, type TarotMode } from '$lib/stores/tarotSession';

	const guideImage = 'intro/the_veil.png';

	let t;

	let allCardsFlipped: boolean = false;

	let cardCount: 1 | 2 | 3 = 3;
	// restrict to valid spread sizes

	let isDealing = false;
	let isReady = false;
	let dealtIds = new Set<string>();
	let imageReadyIds = new Set<string>();

	let questionSource: 'custom' | 'suggested' = 'custom';
	let customQuestionDraft = '';
	let scrollQuestionIndex = 0;

	let previousCardCount: 1 | 2 | 3 = cardCount;
	// Used to detect spread size changes

	let isLoading = false;
	let error: string = '';
	let hasSelectedMode = false;

	let displayedInterpretation: string = '';
	let typingInterval: ReturnType<typeof setInterval> | null = null;

	let activeFetchKey = '';
	let loadedInterpretationKey = '';
	let failedInterpretationKey = '';

	let deckPreloadIndex = 0;
	let deckPreloadTimer: ReturnType<typeof setTimeout> | null = null;
	let hasStartedDeckPreload = false;
	let isDeckPreloadInFlight = false;

	const DECK_PRELOAD_START_DELAY_MS = 1000;
	const DECK_PRELOAD_STEP_DELAY_MS = 120;

	onMount(() => {
		// Card backs are also preloaded in app.html; this keeps a decoded image ready for JS-driven draws.
		void preloadCardBackImage();

		const startDeckPreload = () => {
			hasStartedDeckPreload = true;
			void preloadDeckImages();
		};

		// Starta hela kortleken först när sidan är lugn.
		if ('requestIdleCallback' in window) {
			const idleId = window.requestIdleCallback(
				() => {
					startDeckPreload();
				},
				{ timeout: DECK_PRELOAD_START_DELAY_MS }
			);

			return () => {
				window.cancelIdleCallback(idleId);
				if (deckPreloadTimer) clearTimeout(deckPreloadTimer);
			};
		}

		deckPreloadTimer = setTimeout(() => {
			deckPreloadTimer = null;
			startDeckPreload();
		}, DECK_PRELOAD_START_DELAY_MS);

		return () => {
			if (deckPreloadTimer) clearTimeout(deckPreloadTimer);
		};
	});

	const DEAL_DELAY_MS = 160;

	function scheduleNextDeckPreload() {
		if (deckPreloadTimer) clearTimeout(deckPreloadTimer);
		deckPreloadTimer = setTimeout(() => {
			deckPreloadTimer = null;
			void preloadDeckImages();
		}, DECK_PRELOAD_STEP_DELAY_MS);
	}

	async function preloadDeckImages() {
		if (isDealing || isDeckPreloadInFlight || deckPreloadIndex >= tarotDeck.length) return;

		const card = tarotDeck[deckPreloadIndex];
		const img = new Image();
		img.decoding = 'async';
		img.fetchPriority = 'low';
		isDeckPreloadInFlight = true;

		const advance = () => {
			isDeckPreloadInFlight = false;
			deckPreloadIndex += 1;
			scheduleNextDeckPreload();
		};

		img.onload = advance;
		img.onerror = advance;
		img.src = `${base}/tarot/cards/${card.image}`;
	}

	function wait(ms: number) {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	async function preloadCards(cards: TarotCardData[]): Promise<void> {
		await Promise.all(
			cards.map(
				(card) =>
					new Promise<void>((resolve) => {
						const img = new Image();
						let isSettled = false;
						let hasLoaded = false;
						img.fetchPriority = 'auto';
						img.decoding = 'async';
						let hasRetried = false;

						const TIMEOUT_MS = 5000;
						const timeoutId = setTimeout(() => {
							if (isSettled || hasLoaded) return;

							if (!hasRetried) {
								hasRetried = true;
								console.warn('Image load timeout, retrying:', card.image);
								img.src = `${base}/tarot/cards/${card.image}`;
								return;
							}

							isSettled = true;
							console.warn('Image load timeout after retry, resolving:', card.image);
							resolve();
						}, TIMEOUT_MS);

						const finalize = () => {
							if (isSettled) return;
							isSettled = true;

							clearTimeout(timeoutId);
							void img.decode().catch(() => {});
							resolve();
						};

						img.onload = () => {
							hasLoaded = true;
							finalize();
						};
						img.onerror = () => {
							if (isSettled) return;
							isSettled = true;
							resolve();
						};
						img.src = `${base}/tarot/cards/${card.image}`;

						if (img.complete) {
							finalize();
						}
					})
			)
		);
	}

	function updateReadyState() {
		const totalCards = $tarotSession.selectedCards.length;
		isReady = totalCards > 0 && dealtIds.size === totalCards && imageReadyIds.size === totalCards;

		if (isReady) {
			isDealing = false;

			// 🔥 vibration (om device stödjer det)
			if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
				navigator.vibrate(20);
			}
		}
	}

	function startTyping(text: string) {
		if (typingInterval) {
			clearInterval(typingInterval);
		}

		displayedInterpretation = '';
		let index = 0;

		typingInterval = setInterval(() => {
			if (index < text.length) {
				displayedInterpretation += text[index];
				index++;
			} else {
				clearInterval(typingInterval!);
				typingInterval = null;
			}
		}, 15);
	}

	function stopTyping() {
		if (typingInterval) {
			clearInterval(typingInterval);
			typingInterval = null;
		}
	}

	function getInterpretationKey(
		lang: 'sv' | 'en' = $language ?? 'sv',
		selectedMode: TarotMode = $tarotSession.mode ?? 'soft'
	) {
		return [
			$tarotSession.drawId,
			lang,
			selectedMode,
			$tarotSession.question.trim(),
			$tarotSession.selectedCards.map((card) => card.id).join(',')
		].join('|');
	}

	function clearInterpretationState() {
		stopTyping();
		$tarotSession.interpretation = '';
		displayedInterpretation = '';
		error = '';
	}

	function showCachedInterpretation(cachedInterpretation: string, key: string) {
		error = '';
		isLoading = false;
		failedInterpretationKey = '';
		loadedInterpretationKey = key;
		$tarotSession.interpretation = cachedInterpretation;
		startTyping(cachedInterpretation);
	}

	$: t = translations[$language ?? 'sv'];
	$: hasSelectedMode = $tarotSession.mode !== null;
	$: if (
		$tarotSession.interpretation &&
		!displayedInterpretation &&
		!isLoading &&
		!typingInterval
	) {
		displayedInterpretation = $tarotSession.interpretation;
	}

	$: visibleQuestions = t.questions[cardCount].slice(0, 3);

	$: if (cardCount !== previousCardCount) {
		scrollQuestionIndex = 0;
		previousCardCount = cardCount;
	}

	$: if (questionSource === 'suggested' && !$tarotSession.hasDrawn && !isDealing) {
		$tarotSession.question = visibleQuestions[scrollQuestionIndex] ?? '';
	}

	function selectQuestionSource(source: 'custom' | 'suggested') {
		if (source === questionSource) return;

		if (questionSource === 'custom') customQuestionDraft = $tarotSession.question;
		questionSource = source;
		if (source === 'custom') $tarotSession.question = customQuestionDraft;
	}

	function resetDraw() {
		stopTyping();
		$tarotSession = createTarotSession();
		questionSource = 'custom';
		customQuestionDraft = '';
		scrollQuestionIndex = 0;
		isDealing = false;
		isReady = false;
		dealtIds = new Set<string>();
		imageReadyIds = new Set<string>();
		error = '';
		isLoading = false;
		activeFetchKey = '';
		loadedInterpretationKey = '';
		failedInterpretationKey = '';
		displayedInterpretation = '';
	}

	function handleFlipChange(payload: { id: string; isFlipped: boolean }) {
		if (!imageReadyIds.has(payload.id)) return;

		const next = new Set($tarotSession.flippedIds);

		if (payload.isFlipped) {
			next.add(payload.id);
		} else {
			next.delete(payload.id);
		}

		$tarotSession.flippedIds = next;
	}

	$: allCardsFlipped =
		$tarotSession.selectedCards.length > 0 &&
		$tarotSession.flippedIds.size === $tarotSession.selectedCards.length;

	$: if (allCardsFlipped && $tarotSession.hasDrawn && hasSelectedMode) {
		const lang = $language ?? 'sv';
		const selectedMode = $tarotSession.mode ?? 'soft';
		const interpretationKey = getInterpretationKey(lang, selectedMode);
		const cachedInterpretation = $tarotSession.mode
			? $tarotSession.interpretationCache[lang]?.[$tarotSession.mode]
			: undefined;

		if (cachedInterpretation) {
			if ($tarotSession.interpretation === cachedInterpretation) {
				loadedInterpretationKey = interpretationKey;
				failedInterpretationKey = '';
			} else if (
				loadedInterpretationKey !== interpretationKey ||
				$tarotSession.interpretation !== cachedInterpretation
			) {
				showCachedInterpretation(cachedInterpretation, interpretationKey);
			}
		} else if (loadedInterpretationKey === interpretationKey) {
			clearInterpretationState();
			loadedInterpretationKey = '';
		} else if (
			failedInterpretationKey !== interpretationKey &&
			activeFetchKey !== interpretationKey
		) {
			fetchInterpretation(interpretationKey, lang, selectedMode);
		}
	}

	async function newCards() {
		if (isDealing) return;

		// reset
		$tarotSession.selectedCards = [];
		$tarotSession.flippedIds = new Set<string>();
		$tarotSession.hasDrawn = false;
		isDealing = true;
		// 🔥 stoppa bakgrunds-preload direkt
		if (deckPreloadTimer) {
			clearTimeout(deckPreloadTimer);
			deckPreloadTimer = null;
		}
		// 🔥 reset in-flight preload so it does not block draw priority
		isDeckPreloadInFlight = false;
		$tarotSession.drawId++;
		$tarotSession.drawnAtUtc = new Date().toISOString();
		dealtIds = new Set<string>();
		imageReadyIds = new Set<string>();
		isReady = false;
		// 🔥 optional: let deck preload resume from current position after draw
		// (do NOT reset index to 0, just ensure it continues later cleanly)

		// skapa nytt kort
		const deckCopy = [...tarotDeck];
		const returnSelected: TarotCardData[] = [];

		while (returnSelected.length < cardCount && deckCopy.length > 0) {
			const randomIndex = Math.floor(Math.random() * deckCopy.length);

			// plocka kortet
			const [card] = deckCopy.splice(randomIndex, 1);

			// lägg i selectedCards
			returnSelected.push(card);
		}
		void preloadCardBackImage();

		// Start preloading in parallel (do not block dealing)
		void preloadCards(returnSelected);

		for (const card of returnSelected) {
			$tarotSession.selectedCards = [...$tarotSession.selectedCards, card];
			await wait(DEAL_DELAY_MS);
		}

		$tarotSession.hasDrawn = true;
		// isDealing sätts när alla kort är klara
	}

	function handleCardDealt(event: CustomEvent<{ id: string }>) {
		const id = event.detail.id;

		const next = new Set(dealtIds);
		next.add(id);
		dealtIds = next;
		updateReadyState();
	}

	function handleCardImageReady(event: CustomEvent<{ id: string }>) {
		const id = event.detail.id;

		const next = new Set(imageReadyIds);
		next.add(id);
		imageReadyIds = next;
		updateReadyState();
	}

	$: if (
		hasStartedDeckPreload &&
		!isDealing &&
		!isDeckPreloadInFlight &&
		deckPreloadIndex < tarotDeck.length &&
		!deckPreloadTimer
	) {
		scheduleNextDeckPreload();
	}

	function selectMode(selected: TarotMode) {
		$tarotSession.mode = selected;

		const lang = $language ?? 'sv';
		const interpretationKey = getInterpretationKey(lang, selected);
		const cachedInterpretation = $tarotSession.interpretationCache[lang]?.[selected];

		if (cachedInterpretation) {
			showCachedInterpretation(cachedInterpretation, interpretationKey);
			return;
		}

		if (loadedInterpretationKey !== interpretationKey) {
			clearInterpretationState();
		}
	}

	async function fetchInterpretation(
		interpretationKey = getInterpretationKey(),
		lang: 'sv' | 'en' = $language ?? 'sv',
		selectedMode: TarotMode = $tarotSession.mode ?? 'soft'
	) {
		if (!$tarotSession.question.trim() || $tarotSession.selectedCards.length === 0) return;
		if (!hasSelectedMode) return;
		if (activeFetchKey === interpretationKey || failedInterpretationKey === interpretationKey)
			return;

		try {
			activeFetchKey = interpretationKey;
			isLoading = true;
			error = '';
			if (loadedInterpretationKey !== interpretationKey) {
				stopTyping();
				$tarotSession.interpretation = '';
				displayedInterpretation = '';
			}

			const result = await interpretTarot({
				question: $tarotSession.question,
				cards: $tarotSession.selectedCards.map((c) => c.shortName),
				cardMeanings: $tarotSession.selectedCards.map((c) => c.meaning[lang]),
				language: lang,
				mode: selectedMode,
				drawnAtUtc: $tarotSession.drawnAtUtc
			});

			if (activeFetchKey !== interpretationKey) {
				return;
			}

			const nextInterpretation = result?.interpretation?.trim() ?? '';

			if (!nextInterpretation) {
				throw new Error('No interpretation returned');
			}

			$tarotSession.interpretationCache = {
				...$tarotSession.interpretationCache,
				[lang]: {
					...$tarotSession.interpretationCache[lang],
					[selectedMode]: nextInterpretation
				}
			};
			$tarotSession.interpretation = nextInterpretation;
			loadedInterpretationKey = interpretationKey;
			failedInterpretationKey = '';
			startTyping(nextInterpretation);
			setTimeout(() => {
				document.querySelector('.prompt')?.scrollIntoView({ behavior: 'smooth' });
			}, 50);
		} catch (err) {
			if (activeFetchKey !== interpretationKey) {
				return;
			}

			stopTyping();
			displayedInterpretation = '';
			error = err instanceof Error ? err.message : 'Something went wrong';
			$tarotSession.interpretation = '';
			loadedInterpretationKey = '';
			failedInterpretationKey = interpretationKey;
			return;
		} finally {
			if (activeFetchKey === interpretationKey) {
				isLoading = false;
				activeFetchKey = '';
			}
		}
	}
</script>

<div class="page-wrapper">
	<div class="app">
		<header class="header">
			<h1>{t.page.title}</h1>

			<div class="status" aria-live="polite">
				{#if !$tarotSession.hasDrawn}
					<p class="intro">{t.page.intro}</p>
				{:else}
					<p class="progress">
						{#if $tarotSession.flippedIds.size === 0}
							{t.page.flipHint($tarotSession.selectedCards.length)}
						{:else}
							{t.page.progress($tarotSession.flippedIds.size, $tarotSession.selectedCards.length)}
						{/if}
					</p>
				{/if}
			</div>
		</header>

		<section class="cards" class:dealing={isDealing} class:three-card-spread={cardCount === 3}>
			{#if !$tarotSession.hasDrawn && !isDealing}
				<div class="veil-slot">
					<div class="theVeil">
						<img
							src={`${base}/tarot/${guideImage}`}
							alt="Tarotkort – vägledning"
							loading="eager"
							decoding="async"
							width="1024"
							height="1529"
						/>
					</div>
				</div>
			{:else if $tarotSession.selectedCards.length > 0}
				{#each $tarotSession.selectedCards as card (card.id)}
					<TarotCard
						{card}
						isFlipped={$tarotSession.flippedIds.has(card.id)}
						isInteractive={imageReadyIds.has(card.id)}
						{isReady}
						shouldAnimateDeal={isDealing}
						onFlipChange={handleFlipChange}
						on:dealt={handleCardDealt}
						on:imageready={handleCardImageReady}
					/>
				{/each}
			{/if}
		</section>

		<section class="controls">
			<div class="control-inner">
				<div class="question">
					{#if !$tarotSession.hasDrawn && !isDealing}
						<div class="card-count">
							<label>
								<input type="radio" bind:group={cardCount} value={1} disabled={isDealing} />
								{t.page.cardCountLabel(1)}
							</label>

							<label>
								<input type="radio" bind:group={cardCount} value={2} disabled={isDealing} />
								{t.page.cardCountLabel(2)}
							</label>

							<label>
								<input type="radio" bind:group={cardCount} value={3} disabled={isDealing} />
								{t.page.cardCountLabel(3)}
							</label>
						</div>
					{/if}

					{#if !$tarotSession.hasDrawn && !isDealing}
						<fieldset class="question-source">
							<legend>{t.page.questionSourceLabel}</legend>
							<div class="question-source-options">
								<label class:active={questionSource === 'custom'}>
									<input
										type="radio"
										name="question-source"
										checked={questionSource === 'custom'}
										on:change={() => selectQuestionSource('custom')}
									/>
									{t.page.customQuestion}
								</label>
								<label class:active={questionSource === 'suggested'}>
									<input
										type="radio"
										name="question-source"
										checked={questionSource === 'suggested'}
										on:change={() => selectQuestionSource('suggested')}
									/>
									{t.page.suggestedQuestion}
								</label>
							</div>
						</fieldset>
					{/if}

					{#if $tarotSession.hasDrawn || isDealing || questionSource === 'custom'}
						<label>
							<span>{t.page.questionLabel}</span>
							<textarea
								bind:value={$tarotSession.question}
								placeholder={t.page.questionPlaceholder}
								disabled={$tarotSession.hasDrawn || isDealing}
							></textarea>
						</label>
					{:else}
						<div class="suggestions">
							<TarotScroll
								questions={visibleQuestions}
								bind:currentIndex={scrollQuestionIndex}
								title={$language === 'sv' ? 'Vald fråga' : 'Selected question'}
								hint={$language === 'sv'
									? 'Svep eller använd pilarna för att byta fråga'
									: 'Swipe or use the arrows to change questions'}
								ariaLabel={$language === 'sv'
									? 'Interaktiv tarotrulle med frågor'
									: 'Interactive tarot scroll of questions'}
							/>
							<div class="chosen-question">
								{#each visibleQuestions as preview}
									<p class="question-sizing" aria-hidden="true">
										<strong>{t.page.questionLabel}</strong>
										{preview}
									</p>
								{/each}
								<p aria-live="polite">
									<strong>{t.page.questionLabel}</strong>
									{$tarotSession.question}
								</p>
							</div>
						</div>
					{/if}
				</div>
				{#if !$tarotSession.hasDrawn}
					<Button on:click={newCards} disabled={!$tarotSession.question.trim() || isDealing}>
						{t.page.drawButton(cardCount)}
					</Button>
				{/if}
			</div>
		</section>
		{#if allCardsFlipped}
			<section class="prompt" aria-labelledby="reading-style-heading">
				<div class="mode-select">
					<h2 id="reading-style-heading">{t.page.modeLabel}</h2>
					<p>{t.page.modeHint}</p>

					<div class="mode-buttons">
						<Button
							on:click={() => selectMode('soft')}
							disabled={isLoading}
							variant={$tarotSession.mode === 'soft' && hasSelectedMode ? 'primary' : 'ghost'}
						>
							{t.page.modeSoft}
						</Button>

						<Button
							on:click={() => selectMode('direct')}
							disabled={isLoading}
							variant={$tarotSession.mode === 'direct' && hasSelectedMode ? 'primary' : 'ghost'}
						>
							{t.page.modeDirect}
						</Button>
					</div>
				</div>

				{#if isLoading && !$tarotSession.interpretation && !error}
					<p class="loading" role="status">{t.page.readingLoading}</p>
				{/if}

				{#if $tarotSession.interpretation && !error}
					<TarotInterpretation
						interpretation={$tarotSession.interpretation}
						{displayedInterpretation}
						mode={$tarotSession.mode ?? undefined}
					/>
				{:else if error}
					<TarotPrompt
						cards={$tarotSession.selectedCards}
						question={$tarotSession.question}
						mode={$tarotSession.mode ?? undefined}
					/>
				{/if}
			</section>
		{/if}
		<div class="controls">
			<div class="control-inner">
				{#if $tarotSession.hasDrawn}
					<Button variant="ghost" on:click={resetDraw}>
						{t.page.resetButton}
					</Button>
				{/if}
				<div class="secondary-actions">
					<Button variant="subtle" on:click={() => goto('/deck')}>
						{t.page.deckButton}
					</Button>
				</div>
			</div>
		</div>
	</div>
</div>

<style lang="scss">
	/*prevent mobile overflow*/
	*,
	*::before,
	*::after {
		box-sizing: border-box;
	}
	.page-wrapper {
		position: relative;
		min-height: 100vh;
		width: 100%;
	}

	.page-wrapper::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(circle at center, transparent 65%, rgba(0, 0, 0, 0.08) 100%);
		z-index: 0;
	}

	.status {
		min-height: 1.5rem;
		text-align: center;
	}

	.status p {
		transition: opacity 0.2s ease;
	}

	.intro {
		font-size: 0.9rem;
		color: var(--muted-color);
	}

	.progress {
		text-align: center;
		font-size: 0.85rem;
		color: var(--muted-color);
	}

	.app {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: 900px;
		margin: 0 auto;
		padding: 2rem 1rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.header {
		position: relative;
		text-align: center;
	}

	.header h1 {
		color: var(--text-color);
		font-size: 1.8rem;
		font-weight: 500;
		margin-bottom: 0.5rem;
	}

	.theVeil {
		width: 230px;
		aspect-ratio: 2 / 3;

		display: flex;
		justify-content: center;
		align-items: center;

		animation: veil-float 18s linear infinite;
		filter: drop-shadow(0 16px 30px rgba(0, 0, 0, 0.38)) drop-shadow(0 40px 80px rgba(0, 0, 0, 0.3));

		transform-style: preserve-3d;
	}

	@media (max-width: 600px) {
		.theVeil {
			width: min(46vw, 176px);

			filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.32))
				drop-shadow(0 24px 48px rgba(0, 0, 0, 0.22));
		}
	}

	@keyframes veil-float {
		0% {
			transform: rotateZ(0deg) rotateX(1.5deg);
		}
		25% {
			transform: rotateZ(-1.2deg) rotateX(2deg);
		}
		50% {
			transform: rotateZ(0.3deg) rotateX(1.6deg);
		}
		75% {
			transform: rotateZ(1.2deg) rotateX(2deg);
		}
		100% {
			transform: rotateZ(0deg) rotateX(1.5deg);
		}
	}

	.veil-slot {
		display: flex;
		justify-content: center;
	}

	.theVeil img {
		width: 100%;
		height: 100%;
		object-fit: cover;

		opacity: 0.95;
		border-radius: 12px;
		box-shadow: inset 0 0 0 1px var(--card-border);
	}

	.cards {
		display: flex;
		justify-content: center;
		gap: 1.5rem;
		flex-wrap: wrap;
	}

	@media (max-width: 600px) {
		.cards {
			--reading-card-width: min(calc((100% - 0.5rem) / 2), 176px);
			gap: 0.5rem;
		}

		.cards.three-card-spread {
			--reading-card-width: min(calc((100% - 1rem) / 3), 148px);
		}
	}
	.card-count {
		display: flex;
		gap: 1rem;
		justify-content: center;
	}

	.card-count label {
		padding: 0.35rem 0.6rem;
		border-radius: 8px;
		transition: background 0.2s ease;
	}

	.card-count label:hover {
		background: var(--surface-color);
		cursor: pointer;
	}

	.card-count input[type='radio'] {
		accent-color: var(--accent-light);
		cursor: pointer;
	}

	.controls {
		display: flex;
		justify-content: center;
	}

	.cards.dealing {
		pointer-events: none;
		cursor: progress;
	}

	.cards.dealing :global(.card) {
		opacity: 0.85;
		transform: scale(0.98);
	}

	.control-inner {
		width: 100%;
		max-width: 420px;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.controls button {
		width: 100%;
		max-width: 420px;
	}

	.secondary-actions {
		display: flex;
		justify-content: center;
		margin-top: -0.1rem;
	}

	.secondary-actions :global(button) {
		max-width: 220px;
	}

	.question {
		width: 100%;
		max-width: 420px;
		text-align: left;
	}

	.question-source {
		margin: 0.85rem 0;
		padding: 0;
		border: 0;
	}

	.question-source legend {
		margin-bottom: 0.45rem;
		font-weight: 600;
	}

	.question-source-options {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.question-source-options label {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.55rem;
		border: 1px solid var(--muted-color);
		border-radius: 8px;
		cursor: pointer;
	}

	.question-source-options label.active {
		background: var(--surface-color);
		border-color: var(--accent-light);
	}

	.question-source-options input {
		margin: 0;
		accent-color: var(--accent-light);
	}

	.chosen-question {
		display: grid;
		margin-top: 0.75rem;
	}

	/* Measure every option at the current width so switching questions keeps the buttons in place. */
	.chosen-question p {
		grid-area: 1 / 1;
		margin: 0;
	}

	.question-sizing {
		visibility: hidden;
	}

	.question textarea {
		width: 100%;
		min-height: 60px;
		box-sizing: border-box;
		font-size: 16px;

		background: var(--surface-color);
		border: 1px solid var(--muted-color);
		color: var(--text-color);
		border-radius: 8px;
		padding: 0.5rem;
	}

	.suggestions {
		margin-top: 0.85rem;
	}

	.prompt {
		margin-top: 2rem;
		max-width: 800px;
		margin-left: auto;
		margin-right: auto;
		width: 100%;
	}
	.loading {
		text-align: center;
		font-size: 0.9rem;
		color: var(--muted-color);
		margin-bottom: 0.5rem;
	}
	.mode-select {
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.mode-buttons {
		display: flex;
		gap: 0.5rem;
		justify-content: center;
	}

	.mode-select h2 {
		margin: 0;
		font-size: 1.25rem;
	}

	.mode-select p {
		margin: 0;
		color: var(--muted-color);
	}

	.mode-buttons :global(button) {
		flex: 1;
		max-width: 200px;
	}
</style>
