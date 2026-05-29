<template>
  <view class="page">
    <!-- NavBar -->
    <wd-navbar title="我的" custom-style="background: linear-gradient(135deg, #1677FF, #4096FF);">
      <template #title>
        <text style="color: #fff; font-size: 36rpx; font-weight: 600"> 我的 </text>
      </template>
      <template #right>
        <wd-icon
          name="setting1"
          size="22px"
          color="#fff"
          custom-class="nav-icon"
          @click="goSetting"
        />
      </template>
    </wd-navbar>

    <!-- 用户信息卡片 -->
    <view class="user-header">
      <wd-avatar size="large" custom-class="avatar">
        <image src="https://picsum.photos/seed/avatar/150/150" mode="aspectFill" />
      </wd-avatar>
      <view class="user-info">
        <text class="user-name"> 用户昵称 </text>
        <text class="user-desc"> 这个人很懒，什么都没写 </text>
      </view>
      <wd-icon name="arrow-right" size="18px" color="#fff" />
    </view>

    <!-- 数据概览 -->
    <view class="stats-card">
      <view v-for="stat in stats" :key="stat.label" class="stat-item">
        <text class="stat-value">
          {{ stat.value }}
        </text>
        <text class="stat-label">
          {{ stat.label }}
        </text>
      </view>
    </view>

    <!-- 订单入口 -->
    <wd-cell-group title="我的订单" custom-class="section">
      <wd-cell title="待付款" icon="wallet" is-link>
        <template #icon>
          <wd-badge :value="2">
            <wd-icon name="wallet" size="20px" />
          </wd-badge>
        </template>
      </wd-cell>
      <wd-cell title="待发货" icon="deliver" is-link />
      <wd-cell title="待收货" icon="bag" is-link>
        <template #icon>
          <wd-badge :value="1">
            <wd-icon name="bag" size="20px" />
          </wd-badge>
        </template>
      </wd-cell>
      <wd-cell title="待评价" icon="star" is-link />
      <wd-cell title="退款/售后" icon="refund" is-link />
    </wd-cell-group>

    <!-- 服务入口 -->
    <wd-cell-group title="更多服务" custom-class="section">
      <wd-cell title="收货地址" icon="location" is-link />
      <wd-cell title="优惠券" icon="coupon" is-link />
      <wd-cell title="会员中心" icon="vip" is-link />
      <wd-cell title="联系客服" icon="service" is-link />
    </wd-cell-group>

    <!-- 退出登录 -->
    <view class="logout-wrapper">
      <wd-button type="danger" variant="plain" block @click="onLogout"> 退出登录 </wd-button>
    </view>

    <view class="safe-bottom" />
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

interface StatItem {
  label: string
  value: number | string
}

const stats = ref<StatItem[]>([
  { label: '收藏', value: 12 },
  { label: '足迹', value: 8 },
  { label: '优惠券', value: 3 },
  { label: '积分', value: 1280 },
])

function goSetting(): void {
  uni.navigateTo({ url: '/pages-sub/pages-setting/index' })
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
.page {
  min-height: 100vh;
  background-color: #f5f6fa;
}

.user-header {
  display: flex;
  align-items: center;
  padding: 48rpx 32rpx 48rpx;
  background: linear-gradient(135deg, #1677ff, #4096ff);

  .avatar {
    flex-shrink: 0;
  }

  .user-info {
    flex: 1;
    margin-left: 24rpx;
    display: flex;
    flex-direction: column;
  }

  .user-name {
    font-size: 36rpx;
    font-weight: 600;
    color: #fff;
  }

  .user-desc {
    margin-top: 8rpx;
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.75);
  }
}

.stats-card {
  display: flex;
  margin: -32rpx 24rpx 24rpx;
  padding: 32rpx 16rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #1a1a1a;
}

.stat-label {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #8c8c8c;
}

:deep(.section) {
  margin: 0 24rpx 24rpx;
  border-radius: 16rpx !important;
  overflow: hidden;
}

.logout-wrapper {
  margin: 48rpx 24rpx 0;
}

.nav-icon {
  margin-right: 8rpx;
}
</style>
