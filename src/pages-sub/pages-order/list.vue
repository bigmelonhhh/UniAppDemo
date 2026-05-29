<template>
  <wd-config-provider theme="light">
    <view class="order-list safe-bottom">
      <wd-navbar title="订单列表" />

      <!-- 标签切换 -->
      <wd-tabs v-model="activeTab" sticky @change="onTabChange">
        <wd-tab v-for="tab in tabs" :key="tab.value" :title="tab.label" :name="tab.value" />
      </wd-tabs>

      <!-- 订单卡片列表 -->
      <view v-if="orders.length" class="order-content">
        <wd-card v-for="order in orders" :key="order.id" title="订单号" custom-class="order-card">
          <template #title>
            <view class="order-header">
              <text class="order-no">
                {{ order.orderNo }}
              </text>
              <wd-tag :type="order.statusType" size="small">
                {{ order.statusText }}
              </wd-tag>
            </view>
          </template>
          <view class="order-body">
            <text class="order-title">
              {{ order.title }}
            </text>
            <text class="order-price"> ¥{{ order.price.toFixed(2) }} </text>
          </view>
          <view class="order-footer">
            <text class="order-time">
              {{ order.time }}
            </text>
            <wd-button size="small" type="primary" variant="plain" @click="onOrderDetail(order)">
              查看详情
            </wd-button>
          </view>
        </wd-card>
      </view>

      <wd-empty v-else type="content" description="暂无订单" />

      <!-- 加载更多 -->
      <wd-loadmore :state="loadState" />
    </view>
  </wd-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

interface OrderItem {
  id: number
  orderNo: string
  title: string
  price: number
  time: string
  statusText: string
  statusType: 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

const activeTab = ref('all')
const loadState = ref<'finished' | 'loading'>('finished')

const tabs = [
  { label: '全部', value: 'all' },
  { label: '待付款', value: 'pending' },
  { label: '待发货', value: 'shipped' },
  { label: '已完成', value: 'done' },
]

const orders = ref<OrderItem[]>([
  {
    id: 1,
    orderNo: 'NO20260529001',
    title: 'iPhone 15 Pro Max 256GB',
    price: 9999.0,
    time: '2026-05-29 10:30',
    statusText: '待付款',
    statusType: 'warning',
  },
  {
    id: 2,
    orderNo: 'NO20260528002',
    title: 'MacBook Pro 14寸 M4芯片',
    price: 14999.0,
    time: '2026-05-28 15:20',
    statusText: '待发货',
    statusType: 'primary',
  },
  {
    id: 3,
    orderNo: 'NO20260525003',
    title: 'AirPods Pro 第二代',
    price: 1899.0,
    time: '2026-05-25 09:15',
    statusText: '已完成',
    statusType: 'success',
  },
])

function onTabChange(_index: number): void {
  // 切换 tab 加载对应订单
}

function onOrderDetail(order: OrderItem): void {
  uni.navigateTo({ url: `/pages-sub/pages-order/detail?id=${order.id}` })
}
</script>

<style lang="scss" scoped>
.order-list {
  min-height: 100vh;
  background-color: #f5f6fa;
}

.order-content {
  padding: 24rpx;
}

:deep(.order-card) {
  margin-bottom: 24rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.order-no {
  font-size: 24rpx;
  color: #8c8c8c;
}

.order-body {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 0;
}

.order-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #1a1a1a;
}

.order-price {
  font-size: 32rpx;
  font-weight: 600;
  color: #ff4d4f;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-time {
  font-size: 22rpx;
  color: #bfbfbf;
}
</style>
