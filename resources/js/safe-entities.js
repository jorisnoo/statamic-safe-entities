import EntityButton from './components/EntityButton.vue';
import EntityVisibilityButton from './components/EntityVisibilityButton.vue';
import { createEntityVisibilityExtension } from './extensions/EntityVisibility.js';
import { eyeOpen } from './icons.js';

Statamic.booting(() => {
    Statamic.$components.register('safe-entities-button', EntityButton);
    Statamic.$components.register('entity-visibility-button', EntityVisibilityButton);

    Statamic.$bard.buttons((allButtons, button) => {
        const labels = Statamic.$config.get('safeEntityButtons');
        return [
            button({
                name: 'safeentities',
                text: labels.insert,
                component: 'safe-entities-button',
                html: '<span class="text-2xs font-mono leading-none">&amp;</span>',
            }),
            button({
                name: 'entityvisibility',
                text: labels.toggle,
                component: 'entity-visibility-button',
                html: eyeOpen,
            }),
        ];
    });

    Statamic.$bard.addExtension(({ tiptap }) => [
        createEntityVisibilityExtension(tiptap),
    ]);
});
