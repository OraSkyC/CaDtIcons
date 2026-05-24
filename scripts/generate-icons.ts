// scripts/generate-icons.ts
import fs from 'fs'
import path from 'path'
import {optimize} from 'svgo'

const ICONS_SRC = path.resolve(process.cwd(), 'icons')
const COMPONENTS_DIR = path.resolve(process.cwd(), 'src/components')
const SRC_DIR = path.resolve(process.cwd(), 'src')
const INDEX_FILE = path.resolve(SRC_DIR, 'index.ts')
const ASYNC_INDEX_FILE = path.resolve(SRC_DIR, 'async.ts')
const USE_ICON_FILE = path.resolve(SRC_DIR, 'useIcon.ts')
const CADT_ICON_FILE = path.resolve(SRC_DIR, 'CadtIcon.vue')

// 清空组件目录
if (fs.existsSync(COMPONENTS_DIR)) {
    fs.rmSync(COMPONENTS_DIR, {recursive: true, force: true})
}
fs.mkdirSync(COMPONENTS_DIR, {recursive: true})

const svgFiles = fs.readdirSync(ICONS_SRC).filter(f => f.endsWith('.svg'))
const exports: string[] = []
const iconNameMap: { [kebabName: string]: string } = {}

for (const file of svgFiles) {
    const rawSvg = fs.readFileSync(path.join(ICONS_SRC, file), 'utf8')

    // 优化 SVG：转换固定颜色为 currentColor，保留 fill/stroke 结构
    const result = optimize(rawSvg, {
        plugins: [
            'cleanupAttrs',
            'removeDoctype',
            'removeComments',
            {
                name: 'convertColors',
                params: {currentColor: true}
            }
            // 注意：不删除 fill/stroke，只转换颜色值
        ]
    })

    let svgContent = result.data
    // 提取 viewBox
    let viewBox = '0 0 24 24'
    const viewBoxMatch = svgContent.match(/viewBox=["']([^"']+)["']/)
    if (viewBoxMatch) viewBox = viewBoxMatch[1]

    // 提取 <svg> 内部的内容
    const innerMatch = svgContent.match(/<svg[^>]*>([\s\S]*)<\/svg>/)
    if (innerMatch) svgContent = innerMatch[1].trim()

    const baseName = path.basename(file, '.svg')
    const kebabName = baseName.toLowerCase().replace(/_/g, '-')

    // 生成合法的组件名：首字母大写，数字开头加 Icon 前缀
    let rawComponentName = baseName
        .split(/[-_]/)
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join('')
    let componentName = rawComponentName
    if (/^\d/.test(componentName)) {
        componentName = 'Icon' + componentName
    }

    iconNameMap[kebabName] = componentName

    // 生成独立组件模板（组合式 API + viewBox）
    const componentCode = `<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    :viewBox="viewBox"
    v-bind="$attrs"
    :style="{ color: color }"
  >
    ${svgContent}
  </svg>
</template>

<script setup lang="ts">
defineOptions({ name: '${componentName}' })

interface Props {
  size?: number | string
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,
  color: 'currentColor'
})

const viewBox = '${viewBox}'
</script>`

    const outFile = path.join(COMPONENTS_DIR, `${componentName}.vue`)
    fs.writeFileSync(outFile, componentCode)
    exports.push(`export { default as ${componentName} } from './components/${componentName}.vue'`)
}

// ========== 1. 生成主入口 index.ts（同步导出所有图标）==========
const indexContent = exports.join('\n') + '\n'
fs.writeFileSync(INDEX_FILE, indexContent)

// ========== 2. 生成 useIcon.ts（动态导入映射）==========
const useIconContent = `import { defineAsyncComponent, AsyncComponentLoader, markRaw } from 'vue'

const iconLoaders: Record<string, AsyncComponentLoader> = {
${Object.entries(iconNameMap).map(([kebab, comp]) => `  '${kebab}': () => import('./components/${comp}.vue')`).join(',\n')}
}

export const useIcon = (type: string) => {
  const loader = iconLoaders[type]
  if (!loader) {
    console.warn(\`[cadt-icons] Icon "\${type}" not found\`)
    return defineAsyncComponent(() => Promise.reject(new Error(\`Icon "\${type}" not found\`)))
  }
  return markRaw(defineAsyncComponent(loader))
}
`
fs.writeFileSync(USE_ICON_FILE, useIconContent)

// ========== 3. 生成 CadtIcon.vue（统一组件，内部使用 useIcon）==========
const cadtIconComponent = `<template>
  <component
    :is="iconComponent"
    :size="size"
    :color="color"
    v-if="iconComponent"
    v-bind="$attrs"
  />
  <div v-else class="cadt-icon-placeholder" :style="{ width: size + 'px', height: size + 'px' }" />
</template>

<script setup lang="ts">
import { shallowRef, watch, onBeforeMount } from 'vue'
import { useIcon } from './useIcon'

interface Props {
  type: string
  size?: number | string
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,
  color: 'currentColor'
})

const iconComponent = shallowRef<any>(null)

const loadIcon = async () => {
  try {
    const asyncComp = useIcon(props.type)
    iconComponent.value = asyncComp
  } catch (error) {
    console.error(\`Failed to load icon: \${props.type}\`, error)
    iconComponent.value = null
  }
}

onBeforeMount(loadIcon)
watch(() => props.type, loadIcon)
</script>

<style scoped>
.cadt-icon-placeholder {
  display: inline-block;
  background-color: #e0e0e0;
  border-radius: 4px;
}
</style>
`
fs.writeFileSync(CADT_ICON_FILE, cadtIconComponent)

// ========== 4. 生成异步入口 async.ts（导出 useIcon 和 CadtIcon）==========
const asyncContent = `export { useIcon } from './useIcon'
export { default as CadtIcon } from './CadtIcon.vue'
`
fs.writeFileSync(ASYNC_INDEX_FILE, asyncContent)

// ========== 5. 生成类型声明文件 ==========
// 主入口类型
const dtsLines = exports.map(line => {
    const match = line.match(/export { default as (\w+) }/)
    if (match) {
        return `export const ${match[1]}: import('vue').DefineComponent<{ size?: number | string; color?: string }>`
    }
    return ''
}).filter(Boolean)
fs.writeFileSync(path.join(SRC_DIR, 'index.d.ts'), dtsLines.join('\n'))

// 异步入口类型
const asyncDtsContent = `export const useIcon: (type: string) => import('vue').Component
export const CadtIcon: import('vue').DefineComponent<{ type: string; size?: number | string; color?: string }>
`
fs.writeFileSync(path.join(SRC_DIR, 'async.d.ts'), asyncDtsContent)

console.log(`✅ 生成了 ${svgFiles.length} 个独立图标组件（含 viewBox，组合式语法）`)
console.log(`✅ 生成了 useIcon 和 CadtIcon（异步入口）`)