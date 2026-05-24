<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    :viewBox="viewBox"
    v-bind="$attrs"
    :style="{ color: color }"
  >
    <g filter="url(#filter0_i_1141_572)"><path d="M3.81667 7.53766C4.2171 7.72439 4.69309 7.55114 4.87981 7.15071L6.57029 3.52548C6.75701 3.12505 6.58377 2.64906 6.18333 2.46234C5.7829 2.27561 5.30692 2.44886 5.12019 2.84929L3.42972 6.47452C3.24299 6.87495 3.41624 7.35094 3.81667 7.53766Z" fill="currentColor"/></g><defs><filter id="filter0_i_1141_572" x="0" y="0" width="10" height="10" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset/><feGaussianBlur stdDeviation="1"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0.942 0 0 0 0 0.94 0 0 0 0 1 0 0 0 0.1 0"/><feBlend mode="hard-light" in2="shape" result="effect1_innerShadow_1141_572"/></filter></defs>
  </svg>
</template>

<script setup lang="ts">
defineOptions({ name: 'Divide2' })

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