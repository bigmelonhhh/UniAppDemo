<template>
  <wd-config-provider theme="light">
    <view class="order-detail safe-bottom">
      <wd-navbar title="订单详情" left-text="返回" />

      <!-- 订单状态 -->
      <view class="status-bar">
        <wd-steps :active="currentStep" direction="horizontal">
          <wd-step title="已下单" description="2026-05-29" />
          <wd-step title="已付款" description="2026-05-29" />
          <wd-step title="已发货" description="待处理" />
          <wd-step title="已完成" description="待处理" />
        </wd-steps>
      </view>

      <!-- 物流信息 -->
      <wd-cell-group title="物流信息" custom-class="section">
        <wd-cell title="物流公司" value="顺丰速运" />
        <wd-cell title="运单号" value="SF1234567890">
          <template #value>
            <view class="tracking-no">
              <text>SF1234567890</text>
              <wd-button size="small" variant="plain" @click="copyTracking"> 复制 </wd-button>
            </view>
          </template>
        </wd-cell>
      </wd-cell-group>

      <!-- 收货信息 -->
      <wd-cell-group title="收货信息" custom-class="section">
        <wd-cell title="收货人" value="张三 13812345678" />
        <wd-cell title="收货地址" value="浙江省杭州市西湖区文三路 138 号" />
      </wd-cell-group>

      <!-- 金额明细 -->
      <wd-cell-group title="金额明细" custom-class="section">
        <wd-cell title="商品总价" value="¥9999.00" />
        <wd-cell title="运费" value="¥0.00" />
        <wd-cell title="优惠" value="-¥200.00" />
        <wd-cell title="实付款">
          <template #value>
            <text class="total-price"> ¥9799.00 </text>
          </template>
        </wd-cell>
      </wd-cell-group>
    </view>
  </wd-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const currentStep = ref(1)

function copyTracking(): void {
  uni.setClipboardData({ data: 'SF1234567890' }).then(() => {
    uni.showToast({ title: '已复制', icon: 'success' })
  })
}
</script>

<style lang="scss" scoped>
.order-detail {
  min-height: 100vh;
  background-color: #f5f6fa;
}

.status-bar {
  margin: 24rpx;
  padding: 32rpx 16rpx;
  background: #fff;
  border-radius: 16rpx;
}

:deep(.section) {
  margin: 0 24rpx 24rpx;
  border-radius: 16rpx !important;
  overflow: hidden;
}

.tracking-no {
  display: flex;
  align-items: center;
  gap: 16rpx;
  font-size: 28rpx;
}

.total-price {
  font-size: 32rpx;
  font-weight: 600;
  color: #ff4d4f;
}
</style>
