<script setup lang="ts">
import { onLaunch, onShow } from '@dcloudio/uni-app'
import { useAppStore } from '@store/app'

const appStore = useAppStore()

onLaunch(() => {
  appStore.init()
})

onShow(() => {
  // 小程序从后台切回前台时的处理
})
</script>

<style lang="scss">
@import '@styles/variables.scss';
@import '@styles/global.scss';
</style>
