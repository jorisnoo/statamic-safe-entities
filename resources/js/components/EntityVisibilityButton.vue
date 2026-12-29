<template>
    <Button
        class="px-2!"
        :variant="visible ? 'solid' : 'ghost'"
        size="sm"
        :aria-label="button.text"
        v-tooltip="button.text"
        @click="toggle"
    >
        <div class="flex items-center" v-html="icon" />
    </Button>
</template>

<script>
import { Button } from '@statamic/cms/ui';
import { eyeOpen, eyeClosed } from '../icons.js';

export default {
    components: { Button },

    props: {
        button: Object,
        active: Boolean,
        variant: String,
        config: Object,
        bard: {},
        editor: {},
    },

    data() {
        return {
            visible: true,
        };
    },

    computed: {
        icon() {
            return this.visible ? eyeOpen : eyeClosed;
        },
    },

    mounted() {
        this._syncVisible = () => {
            this.visible = this.editor?.storage?.entityVisibility?.visible ?? true;
        };
        this.editor?.on('transaction', this._syncVisible);
    },

    beforeUnmount() {
        this.editor?.off('transaction', this._syncVisible);
    },

    methods: {
        toggle() {
            this.editor.commands.toggleEntityVisibility();
        },
    },
};
</script>
