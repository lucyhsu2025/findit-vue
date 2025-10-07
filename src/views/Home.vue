<template>
  <section>
    <h2>遊戲說明</h2>
    <ol>
      <li>在 <strong>60 秒</strong> 內，找到下列 5 個目標。</li>
      <li>在圖片上點擊對應位置；命中會有回饋。</li>
      <li>完成後會有一題小小口令，進入雙結局。</li>
    </ol>

    <div class="panel">
      <label>
        倒數時間：
        <select v-model.number="seconds">
          <option :value="60">60 秒（預設）</option>
          <option :value="45">45 秒（稍難）</option>
        </select>
      </label>
      <button @click="start">開始遊戲</button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const seconds = ref(60)
function start() {
  router.push({ path: '/game', query: { s: seconds.value } })
}
</script>

<style scoped>
.panel { margin-top: 12px; display:flex; gap:12px; align-items:center; }
button { padding:8px 14px; }
</style>
