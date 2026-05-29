<template>
  <view class="page">
    <!-- NavBar -->
    <wd-navbar title="首页" custom-style="background: linear-gradient(135deg, #1677FF, #4096FF);">
      <template #title>
        <text style="color: #fff; font-size: 36rpx; font-weight: 600"> UniApp Framework </text>
      </template>
    </wd-navbar>

    <!-- 搜索栏 -->
    <view class="search-wrapper">
      <wd-search v-model="keyword" placeholder="搜索" hide-cancel @search="onSearch" />
    </view>

    <!-- Banner -->
    <wd-swiper
      :list="banners"
      :autoplay="true"
      :duration="500"
      :interval="3000"
      custom-class="banner"
    />

    <!-- 功能入口 Grid -->
    <wd-card title="常用功能" custom-class="section-card">
      <wd-row :gutter="12">
        <wd-col v-for="item in features" :key="item.label" :span="8">
          <view class="feature-item" @click="onFeatureClick(item)">
            <wd-badge v-if="item.badge" :value="item.badge">
              <view class="feature-icon">
                {{ item.icon }}
              </view>
            </wd-badge>
            <view v-else class="feature-icon">
              {{ item.icon }}
            </view>
            <text class="feature-label">
              {{ item.label }}
            </text>
          </view>
        </wd-col>
      </wd-row>
    </wd-card>

    <!-- Cell 列表 -->
    <wd-card title="最新动态" custom-class="section-card">
      <wd-cell-group border>
        <wd-cell
          v-for="news in newsList"
          :key="news.id"
          :title="news.title"
          :label="news.time"
          :value="news.tag"
          is-link
          @click="onNewsClick(news)"
        >
          <template #value>
            <wd-tag :type="news.tagType as 'primary' | 'success' | 'warning'" size="small">
              {{ news.tag }}
            </wd-tag>
          </template>
        </wd-cell>
      </wd-cell-group>
    </wd-card>

    <!-- 加载更多 -->
    <wd-loadmore state="finished" />

    <view class="safe-bottom" />
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const keyword = ref('')

interface FeatureItem {
  icon: string
  label: string
  badge?: number
  path?: string
}

interface NewsItem {
  id: number
  title: string
  time: string
  tag: string
  tagType: string
}

const banners = ref([
  { image: 'https://picsum.photos/seed/banner1/690/300', link: '' },
  { image: 'https://picsum.photos/seed/banner2/690/300', link: '' },
])

const features = ref<FeatureItem[]>([
  { icon: '📦', label: '订单', badge: 3 },
  { icon: '🛒', label: '购物车' },
  { icon: '❤️', label: '收藏' },
  { icon: '📋', label: '待办' },
  { icon: '📊', label: '统计' },
  { icon: '⚙️', label: '设置' },
])

const newsList = ref<NewsItem[]>([
  { id: 1, title: '系统升级通知', time: '2026-05-29', tag: '公告', tagType: 'primary' },
  { id: 2, title: '新功能上线：智能推荐', time: '2026-05-28', tag: '新功能', tagType: 'success' },
  { id: 3, title: '系统维护公告', time: '2026-05-27', tag: '提醒', tagType: 'warning' },
])

function onSearch(value: string): void {
  uni.showToast({ title: `搜索: ${value}`, icon: 'none' })
}

function onFeatureClick(item: FeatureItem): void {
  uni.showToast({ title: `点击了${item.label}`, icon: 'none' })
}

function onNewsClick(news: NewsItem): void {
  uni.showToast({ title: news.title, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background-color: #f5f6fa;
}

.search-wrapper {
  padding: 16rpx 24rpx;
  background: #fff;
}

.banner {
  margin: 24rpx;
}

:deep(.section-card) {
  margin: 0 24rpx 24rpx;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx 0;
}

.feature-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  background: linear-gradient(135deg, #e8f4ff, #d6ebff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
}

.feature-label {
  margin-top: 12rpx;
  font-size: 24rpx;
  color: #595959;
}
</style>
