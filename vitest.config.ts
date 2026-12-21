import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  resolve: {
    // 渲染层源码用 @renderer 别名（由 electron.vite.config.ts 注入），
    // 测试里直接 import 渲染层组件时也要能解析到。
    alias: {
      '@renderer': resolve(root, 'src/renderer/src')
    }
  },
  test: {
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
    environment: 'node'
  }
})
