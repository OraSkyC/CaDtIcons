<template>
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
    console.error(`Failed to load icon: ${props.type}`, error)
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
