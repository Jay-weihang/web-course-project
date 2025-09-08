<!-- <script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'


const onThemeChange = (e: string) => {
  document.body.className = e;
};



</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />



  <header flex items-center justify-center gap-2>
    <h2>主题切换</h2>
    <button @click="onThemeChange('default')">default</button>
    <button @click="onThemeChange('peaple')">peaple</button>
    <button @click="onThemeChange('spring')">spring</button>
  </header>

  <div mb-3 flex justify-center gap-2>
    <button bg-primary text-white>primary</button>
    <button bg-warning text-white>warning</button>
    <button bg-danger text-white>danger</button>
    <button bg-info text-white>info</button>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>

 -->
<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import { onMounted } from 'vue'
import { useDark } from './useDark'

const { enableDarkMode, disableDarkMode, applySavedTheme } = useDark()

onMounted(() => {
  applySavedTheme()
})
onMounted(() => {
  applySavedTheme()
})

// 原有主题切换逻辑（不影响暗黑模式）
const onThemeChange = (e: string) => {
  document.body.className = e
}

import {  ref } from 'vue';

// 在组件内定义接口
interface ZhiHuHotList {
  data: ZhiHuHot[]
  paging: Paging
  fresh_text: string
  display_num: number
  display_first: boolean
  fb_bill_main_rise: number
  head_zone: HeadZone
  head_zones: HeadZone2[]
}

interface ZhiHuHot {
  type: string
  style_type: string
  id: string
  card_id: string
  target: Target
  attached_info: string
  detail_text: string
  trend: number
  debut: boolean
  children: Children[]
  card_label?: CardLabel
}

interface Target {
  id: number
  title: string
  url: string
  type: string
  created: number
  answer_count: number
  follower_count: number
  author: Author
  bound_topic_ids: number[]
  comment_count: number
  is_following: boolean
  excerpt: string
}

interface Author {
  type: string
  user_type: string
  id: string
  url_token: string
  url: string
  name: string
  headline: string
  avatar_url: string
}

interface Children {
  type: string
  thumbnail: string
}

interface CardLabel {
  type: string
  icon: string
  night_icon: string
}

interface Paging {
  is_end: boolean
  is_start: boolean
  next: string
  previous: string
  totals: number
}

interface HeadZone {
  type: string
  data: Daum2[]
}

interface Daum2 {
  id: string
  link_url: string
  title: string
  source_type: number
  attached_info: string
  tag: string
  tag_bg_color: string
}

interface HeadZone2 {
  type: string
  data: Daum3[]
}

interface Daum3 {
  id: string
  link_url: string
  title: string
  source_type: number
  attached_info: string
  tag: string
  tag_bg_color: string
}



const list = ref<ZhiHuHot[]>([]);
const loading = ref(false);

const api = 'https://m1.apifoxmock.com/m1/7074910-0-default';

const getData = async () => {
  loading.value = true;
  try {
    const url = `${api}/zhihuHot/list`;
    let response = await fetch(url);
    const res: ZhiHuHotList = await response.json();
    list.value = res.data;
  } catch (error) {
    console.error('获取数据失败:', error);
  } finally {
    loading.value = false;
  }
};

const refreshData = async () => {
  await getData();
};

const loadMore = async () => {
  // 这里可以实现分页加载逻辑
  console.log('加载更多');
};

const toggleHot = (url: string) => {
  if (url) {
    window.open(url, '_blank');
  }
};

const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万';
  }
  return num.toString();
};

onMounted(() => {
  getData();
});



</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>

  <HelloWorld msg="Vite + Vue" />

    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 头部标题 -->
      <div class="flex items-center justify-between mb-8">
        <div class="flex items-center gap-3">
          <div class="i-ri-zhihu-line text-3xl text-blue-600"></div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
            知乎热榜
          </h1>
          <span class="text-sm text-gray-500 dark:text-gray-400">
            实时更新
          </span>
        </div>
        <button 
          @click="refreshData"
          class="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          :class="{ 'animate-spin': loading }"
        >
          <div class="i-carbon-renew text-gray-600 dark:text-gray-300"></div>
        </button>
      </div>

      <!-- 热榜列表 -->
      <div class="space-y-3">
        <div
          v-for="(item, index) in list"
          :key="item.id"
          @click="toggleHot(item.target.url)"
          class="group bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 dark:border-gray-700"
        >
          <!-- 排名标识 -->
          <div class="flex items-start p-4">
            <div class="flex-shrink-0 mr-4">
              <div
                v-if="index < 3"
                class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                :class="{
                  'bg-red-500': index === 0,
                  'bg-orange-500': index === 1,
                  'bg-yellow-500': index === 2
                }"
              >
                {{ index + 1 }}
              </div>
              <div
                v-else
                class="w-8 h-8 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium text-sm"
              >
                {{ index + 1 }}
              </div>
            </div>

            <!-- 内容区域 -->
            <div class="flex-1 min-w-0">
              <!-- 标题 -->
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {{ item.target.title }}
              </h3>

              <!-- 摘要 -->
              <p class="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                {{ item.target.excerpt }}
              </p>

              <!-- 元信息 -->
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <!-- 作者信息 -->
                  <div class="flex items-center gap-2">
                    <img
                      :src="item.target.author.avatar_url"
                      :alt="item.target.author.name"
                      class="w-5 h-5 rounded-full"
                    >
                    <span class="font-medium">{{ item.target.author.name }}</span>
                  </div>

                  <!-- 统计数据 -->
                  <div class="flex items-center gap-3">
                    <div class="flex items-center gap-1">
                      <div class="i-carbon-chat text-xs"></div>
                      <span>{{ formatNumber(item.target.answer_count) }}</span>
                    </div>
                    <div class="flex items-center gap-1">
                      <div class="i-carbon-user-follow text-xs"></div>
                      <span>{{ formatNumber(item.target.follower_count) }}</span>
                    </div>
                  </div>
                </div>

                <!-- 热度趋势 -->
                <div
                  v-if="item.trend !== 0"
                  class="flex items-center gap-1 text-xs font-medium"
                  :class="item.trend > 0 ? 'text-red-500' : 'text-green-500'"
                >
                  <div
                    :class="item.trend > 0 ? 'i-carbon-trending-up' : 'i-carbon-trending-down'"
                  ></div>
                  <span>{{ Math.abs(item.trend) }}</span>
                </div>
              </div>
            </div>

            <!-- 右侧箭头 -->
            <div class="flex-shrink-0 ml-4">
              <div class="i-carbon-chevron-right text-gray-400 group-hover:text-blue-500 transition-colors"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 加载更多 -->
      <div class="mt-8 text-center">
        <button
          @click="loadMore"
          class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors duration-200 flex items-center gap-2 mx-auto"
        >
          <div class="i-carbon-add"></div>
          <span>加载更多</span>
        </button>
      </div>
    </div>
  </div>





  <!-- 原有主题切换按钮 -->
  <header flex items-center justify-center gap-2>
    <h2>主题切换</h2>
    <button @click="onThemeChange('default')">default</button>
    <button @click="onThemeChange('peaple')">peaple</button>
    <button @click="onThemeChange('spring')">spring</button>
  </header>

  <!-- 新增暗黑模式切换按钮 -->
  <div mb-3 flex justify-center gap-2>
    <button @click="disableDarkMode" bg-gray-200 text-black>Light</button>
    <button @click="enableDarkMode" bg-black text-white>Dark</button>
  </div>

  <!-- 示例按钮（可响应暗黑模式） -->
  <div mb-3 flex justify-center gap-2>
    <button bg-primary text-white dark:bg-red-500>primary</button>
    <button bg-warning text-white>warning</button>
    <button bg-danger text-white>danger</button>
    <button bg-info text-white>info</button>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}


.zhihu-hot-list {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.hot-title {
  font-size: 24px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 20px;
  text-align: center;
}

.hot-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hot-item {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
}

.hot-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.hot-rank {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0066ff;
  color: white;
  border-radius: 50%;
  font-weight: 600;
  font-size: 14px;
  margin-right: 16px;
  flex-shrink: 0;
}

.hot-content {
  flex: 1;
  min-width: 0;
}

.hot-title-text {
  font-size: 16px;
  font-weight: 500;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.hot-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
  font-size: 13px;
  color: #8590a6;
}

.hot-answer,
.hot-follower {
  white-space: nowrap;
}

.hot-excerpt {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.hot-author {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.author-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

.author-name {
  font-size: 13px;
  color: #444;
}

.hot-trend {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 4px;
  margin-left: 16px;
  flex-shrink: 0;
}

.trend-up {
  color: #ff4757;
  background: #ffe4e6;
}

.trend-down {
  color: #2ed573;
  background: #e8f8f5;
}

@media (max-width: 768px) {
  .hot-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .hot-rank {
    margin-bottom: 12px;
  }
  
  .hot-trend {
    margin-left: 0;
    margin-top: 8px;
  }
  
  .hot-meta {
    flex-wrap: wrap;
  }
}

/* 自定义样式补充 */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}


</style>