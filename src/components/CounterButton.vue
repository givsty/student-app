<script setup>
import { ref } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  step: { type: Number, default: 1 },
})

const emit = defineEmits(['change'])
const count = ref(0)

function increase() {
  count.value += props.step
  emit('change', count.value)
}
</script>

<template>
  <button type="button" @click="increase">
    {{ props.label }}: {{ count }}
  </button>
</template>