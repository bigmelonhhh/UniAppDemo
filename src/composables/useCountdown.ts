import { ref, onUnmounted } from 'vue'

/** useCountdown —— 倒计时 hooks */
export function useCountdown(seconds: number) {
  const count = ref(seconds)
  const isRunning = ref(false)
  let timer: ReturnType<typeof setInterval> | null = null

  function start(): void {
    if (isRunning.value) return
    isRunning.value = true
    count.value = seconds
    timer = setInterval(() => {
      if (count.value <= 0) {
        stop()
        return
      }
      count.value--
    }, 1000)
  }

  function stop(): void {
    isRunning.value = false
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  onUnmounted(stop)

  return { count, isRunning, start, stop }
}
