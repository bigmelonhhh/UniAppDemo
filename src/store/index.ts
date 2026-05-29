import { createPinia } from 'pinia'
import piniaPluginPersist from 'pinia-plugin-persist-uni'
import type { App } from 'vue'

const pinia = createPinia()
pinia.use(piniaPluginPersist)

export function setupStore(app: App): void {
  app.use(pinia)
}

export { pinia }
