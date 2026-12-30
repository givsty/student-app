<template>
    <article>
      <header>
        <slot name="header">Информация</slot>
      </header>
  
      <div>
        <slot />
      </div>
  
      <footer v-if="$slots.footer">
        <slot name="footer" />
      </footer>
    </article>
  </template>
