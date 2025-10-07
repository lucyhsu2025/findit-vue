<template>
  <div class="app">
    <header class="bar">
      <h1 class="title">Find-it 小遊戲 (MVP)</h1>
      <nav class="nav">
        <router-link to="/">首頁</router-link>
        <router-link to="/game">開始遊戲</router-link>
      </nav>
    </header>

    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app { max-width: 960px; margin: 0 auto; padding: 16px; }
.bar { display:flex; align-items:center; justify-content:space-between; gap:16px; }
.title { font-size: 18px; margin: 0; }
.nav a { margin-left: 10px; }
.main { margin-top: 16px; }
</style>

