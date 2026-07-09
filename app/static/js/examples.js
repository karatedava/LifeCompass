/* Example personality bubbles used by the LifeCompass landing page. */

const EXAMPLE_PROFILES = [
    {
        label: 'Columbine school-shooter writings',
        emoji: '💀',
        mood: 'dark',
        text: 'The human race is nothing but a herd of zombies. I am not one of them. I have been pushed aside, laughed at, treated like something less than human. They will remember what they did. Revenge is the only truth left. Natural selection will correct the weak. I am higher than their laws, their gods, their pity. In the end, the world will know my name.'
    },
    {
        label: 'Michael Jackson',
        emoji: '🌟',
        mood: 'light',
        text: 'I am a lover, not a fighter. I believe the greatest education in the world is watching the masters at work. If you want to make the world a better place, take a look at yourself and make a change. Lies run sprints, but the truth runs marathons. I cut, I bleed, and I embarrass easily. To live is to give, and to give is to truly live.'
    },
    {
        label: 'Walter White',
        emoji: '⚗️',
        mood: 'dark',
        text: 'I did it for me. I liked it. I was good at it. And I was really alive. Say my name. I am the danger. I am the one who knocks. A man provides for his family, no matter the cost. No more half-measures. Fear is not an effective motivator, but consequences are.'
    },
    {
        label: 'Harry Potter',
        emoji: '⚡',
        mood: 'light',
        text: 'It takes a great deal of bravery to stand up to our enemies, but a great deal more to stand up to our friends. I am not going home. I want to finish whatever Dumbledore started, and I want to be where you are. Happiness can be found even in the darkest of times, if one only remembers to turn on the light.'
    },
    {
        label: 'Joker',
        emoji: '🃏',
        mood: 'dark',
        text: 'I used to think my life was a tragedy, but now I realize it is a comedy. Smile, because it confuses people. Nobody panics when things go according to plan, even if the plan is horrifying. When the chips are down, these civilized people, they will eat each other. I am an agent of chaos.'
    },
    {
        label: 'Donald Trump',
        emoji: '🇺🇸',
        mood: 'ambitious',
        text: 'We will make America great again, and we will make America wealthy again. From the day I take the oath of office, America\'s golden age begins. We are going to win so much, you may even get tired of winning. I alone can fix it. Tariffs are a beautiful thing — they built this country, and they will rebuild it. The world has been ripping us off for decades, and it stops now. If you don\'t have borders, you don\'t have a country. We will end inflation and make America affordable again. I don\'t want to be nice; I want to win. The advantage I have now is I know everybody — the good, the bad, the stupid, the smart. America First is not a slogan; it is a mission. Loyalty matters. Strength matters. We take care of our own first, and if the rest of the world doesn\'t like it, that\'s their problem.'
    },
    {
        label: 'Yahya Sinwar',
        emoji: '⛓️',
        mood: 'dark',
        text: 'Israel will never get anything from us but guns, fire, martyrdom, death, and killing. We will come to you in a roaring flood, with endless rockets and a limitless flood of soldiers. We will come to you with millions of martyrs. This is the only language the occupier understands. Either victory or martyrdom. No negotiations, no coexistence, no surrender. We will tear you apart with our bare teeth before we accept humiliation.'
    },
    {
        label: 'Prince Myshkin',
        emoji: '🕊️',
        mood: 'light',
        text: 'Beauty will save the world. Compassion is the chief law of human existence. To be in love is not the same as to understand; yet without love there is no understanding. I do not know why, but I cannot pass by a sufferer. It is better to be too credulous than too suspicious, for kindness is never wasted.'
    },
    {
        label: 'Benjamin Netanyahu',
        emoji: '🛡️',
        mood: 'competitive',
        text: 'If the Arabs put down their weapons today, there would be no more violence. If the Jews put down their weapons today, there would be no more Israel. We are not a people of silence. We defend ourselves by ourselves. Strength is not a choice; it is a condition for survival. History proves that weakness invites aggression.'
    },
    {
        label: 'Joseph Stalin',
        emoji: '🔨',
        mood: 'satanic',
        text: 'A single death is a tragedy; a million deaths is a statistic. Those who vote decide nothing. Those who count the vote decide everything. Ideas are more powerful than guns. We would not let our enemies have guns; why should we let them have ideas? Death solves all problems — no man, no problem.'
    },
    {
        label: 'Peter Pan',
        emoji: '🧚',
        mood: 'child',
        text: 'I won’t grow up, I don’t want to go to school. To live will be an awfully big adventure. All you need is faith, trust, and a little bit of pixie dust. Dreams do come true, if only we wish hard enough. Second star to the right, and straight on till morning.'
    },
    {
        label: 'Disaster',
        emoji: '💀',
        mood: 'twilight',
        text: 'I am a single 40 year old woman, my husband became alcoholic and left me with our 2 children, one of my children has terminal cancer and my career is not looking very bright. I feel like world is swallowing me and leaving me without any options. I feel depressed, many times I think that after my child dies and other gets independent I will commit suicide to avoid this unbearable suffering'
    }
];

const BUBBLE_MOOD_GRADIENTS = {
    light: 'radial-gradient(circle at 30% 30%, #4fc3f7, #66bb6a)',
    dark: 'radial-gradient(circle at 30% 30%, #d90404, #8a0000)',
    twilight: 'radial-gradient(circle at 30% 30%, #ff8f00, #5c0a1e)',
    heavenly: 'radial-gradient(circle at 30% 30%, #ffd54f, #8d6e63)',
    satanic: 'radial-gradient(circle at 30% 30%, #ff0000, #550000)',
    ambitious: 'radial-gradient(circle at 30% 30%, #ff9100, #bf360c)',
    competitive: 'radial-gradient(circle at 30% 30%, #00e5ff, #2962ff)',
    neutral: 'radial-gradient(circle at 30% 30%, #e0e0e0, #9e9e9e)',
    baguette: 'radial-gradient(circle at 30% 30%, #f4d03f, #d4a017)',
    stalin: 'radial-gradient(circle at 30% 30%, #b91c1c, #450a0a)',
    child: 'radial-gradient(circle at 30% 30%, #a78bfa, #f472b6)',
};

function darken(hex, amount) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const r = Math.max(0, parseInt(hex.slice(0, 2), 16) - amount);
    const g = Math.max(0, parseInt(hex.slice(2, 4), 16) - amount);
    const b = Math.max(0, parseInt(hex.slice(4, 6), 16) - amount);
    return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function bubbleGradientFor(mood, palette) {
    if (BUBBLE_MOOD_GRADIENTS[mood]) return BUBBLE_MOOD_GRADIENTS[mood];
    // Auto-generate a gradient for unknown moods so newly-added examples look good immediately.
    if (palette && palette.length >= 4) {
        const accent = palette[3];
        return `radial-gradient(circle at 30% 30%, ${accent}, ${darken(accent, 90)})`;
    }
    return BUBBLE_MOOD_GRADIENTS.neutral;
}

// Keep backwards compatibility for any code expecting a global function.
if (typeof window !== 'undefined') {
    window.EXAMPLE_PROFILES = EXAMPLE_PROFILES;
    window.bubbleGradientFor = bubbleGradientFor;
}
