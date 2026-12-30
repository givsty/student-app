<script setup>
defineProps({
  todo: { type: Object, required: true },
})

const emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <li>
    <label>
      <input
        type="checkbox"
        :checked="todo.done"
        @change="emit('toggle', todo.id)"
      />
      {{ todo.title }}
    </label>

    <button type="button" @click="emit('remove', todo.id)">Удалить</button>
  </li>
</template>