<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { startGame } from './game/main.js'

const canvas2dRef = ref<HTMLCanvasElement | null>(null)
const canvas3dRef = ref<HTMLCanvasElement | null>(null)
let handle: { destroy: () => void } | null = null

onMounted(() => {
  if (canvas2dRef.value && canvas3dRef.value) {
    handle = startGame(canvas2dRef.value, canvas3dRef.value)
  }
})

onBeforeUnmount(() => {
  handle?.destroy()
})
</script>

<template>
  <canvas ref="canvas3dRef" class="cv3d"></canvas>
  <canvas ref="canvas2dRef" class="cv2d"></canvas>
</template>
