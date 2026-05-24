<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    :viewBox="viewBox"
    v-bind="$attrs"
    :style="{ color: color }"
  >
    <g filter="url(#filter0_i_1378_248)"><path d="M5 7.39987L5 2.60013" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></g><defs><filter id="filter0_i_1378_248" x="0" y="0" width="10" height="10" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset/><feGaussianBlur stdDeviation="1"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0.942 0 0 0 0 0.94 0 0 0 0 1 0 0 0 0.1 0"/><feBlend mode="hard-light" in2="shape" result="effect1_innerShadow_1378_248"/></filter></defs>
  </svg>
</template>

<script setup lang="ts">
defineOptions({ name: 'I' })

interface Props {
  size?: number | string
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,
  color: 'currentColor'
})

const viewBox = '0 0 10 10'
</script>