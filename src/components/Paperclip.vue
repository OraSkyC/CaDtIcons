<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    :viewBox="viewBox"
    v-bind="$attrs"
    :style="{ color: color }"
  >
    <g filter="url(#filter0_i_1165_92)"><path d="M5.00004 4.6V7C5.00004 7.49706 5.40299 7.9 5.90004 7.9C6.3971 7.9 6.80004 7.49705 6.80004 7V3.9C6.80004 2.90588 5.99415 2.1 5.00004 2.1C4.00593 2.1 3.20004 2.90589 3.20004 3.9V6.3" stroke="currentColor" stroke-linecap="round"/></g><defs><filter id="filter0_i_1165_92" x="0" y="0" width="10" height="10" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset/><feGaussianBlur stdDeviation="1"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0.942 0 0 0 0 0.94 0 0 0 0 1 0 0 0 0.1 0"/><feBlend mode="hard-light" in2="shape" result="effect1_innerShadow_1165_92"/></filter></defs>
  </svg>
</template>

<script setup lang="ts">
defineOptions({ name: 'Paperclip' })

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