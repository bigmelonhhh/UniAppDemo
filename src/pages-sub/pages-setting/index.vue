<template>
  <wd-config-provider theme="light">
    <view class="setting safe-bottom">
      <wd-navbar title="设置" />

      <wd-cell-group title="账户设置" custom-class="section">
        <wd-cell title="个人信息" is-link />
        <wd-cell title="账号与安全" is-link />
        <wd-cell title="隐私设置" is-link />
      </wd-cell-group>

      <wd-cell-group title="通用设置" custom-class="section">
        <wd-cell title="通知设置" is-link />
        <wd-cell title="通用设置" is-link>
          <template #value>
            <wd-switch v-model="darkMode" size="22px" @change="onDarkModeChange" />
          </template>
        </wd-cell>
        <wd-cell title="清理缓存" value="12.5MB" is-link />
      </wd-cell-group>

      <wd-cell-group title="关于" custom-class="section">
        <wd-cell title="检查更新" is-link>
          <template #value>
            <wd-tag type="primary" size="small"> v1.0.0 </wd-tag>
          </template>
        </wd-cell>
        <wd-cell title="关于我们" is-link />
      </wd-cell-group>

      <view class="logout-wrapper">
        <wd-button type="danger" variant="plain" block @click="onLogout"> 退出登录 </wd-button>
      </view>
    </view>
  </wd-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const darkMode = ref(false)

function onDarkModeChange(value: boolean): void {
  uni.showToast({ title: value ? '暗黑模式已开启' : '暗黑模式已关闭', icon: 'none' })
}

function onLogout(): void {
  uni.showModal({
    title: '提示',
    content: '确定退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '已退出', icon: 'success' })
      }
    },
  })
}
</script>

<style lang="scss" scoped>
.setting {
  min-height: 100vh;
  background-color: #f5f6fa;
}

:deep(.section) {
  margin: 0 24rpx 24rpx;
  border-radius: 16rpx !important;
  overflow: hidden;
}

.logout-wrapper {
  margin: 48rpx 24rpx 0;
}
</style>
