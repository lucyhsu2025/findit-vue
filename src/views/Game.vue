<template>
  <section>
    <h2>尋找下列目標</h2>

    <ul class="targets">
      <li v-for="t in targets" :key="t.id">
        <span>{{ t.label }}</span>
        <span class="badge">未找到</span>
      </li>
    </ul>

    <div class="field">
      <img :src="bg" alt="playfield" />
    </div>

    <p class="hint">（Day 2 將加入：點擊命中＋勾勾回饋）</p>
  </section>
</template>

<script setup>
import bg from '../assets/bg.png'
import { targets } from '../data/targets'
</script>

<style scoped>
.targets { display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap:8px; }
.badge { margin-left: 8px; font-size:12px; background:#eef; padding:2px 6px; border-radius:6px; }
.field { margin-top: 12px; }
.field img { max-width:100%; height:auto; display:block; border:1px solid #ddd; border-radius:4px; }
.hint { color:#777; font-size: 12px; margin-top: 8px; }
</style>
