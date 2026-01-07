import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(persist)

export default pinia // pinia独立维护
export * from './modules/user'
export * from './modules/counter'
