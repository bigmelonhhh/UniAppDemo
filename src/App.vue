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
@use '@styles/variables.scss' as *;
@use '@styles/global.scss';

/* ========== Wot UI v2 主题变量覆盖 ========== */
page {
  /* 主色 */
  --wot-blue-6: #1677ff;
  --wot-blue-5: #4096ff;
  --wot-blue-7: #0958d9;

  /* 成功色 */
  --wot-green-6: #52c41a;
  --wot-green-5: #73d13d;

  /* 警告色 */
  --wot-orange-6: #faad14;

  /* 危险色 */
  --wot-red-6: #ff4d4f;

  /* 文字 */
  --wot-text-main: #1a1a1a;
  --wot-text-secondary: #595959;
  --wot-text-auxiliary: #8c8c8c;
  --wot-text-placeholder: #bfbfbf;

  /* 边框 */
  --wot-border-main: #e5e7eb;
  --wot-border-light: #ebedf0;

  /* 填充/背景 */
  --wot-filled-content: #f5f6fa;
  --wot-filled-bottom: #f5f6fa;
  --wot-filled-strong: #f0f0f0;
}
</style>
