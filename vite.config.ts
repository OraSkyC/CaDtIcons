import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig({
    plugins: [
        vue(),
        dts({
            entryRoot: 'src',
            outDirs: 'dist',
            insertTypesEntry: true,
        }),
    ],
    build: {
        lib: {
            entry: {
                index: path.resolve(__dirname, 'src/index.ts'),
                async: path.resolve(__dirname, 'src/async.ts'),
            },
            formats: ['es', 'cjs'],
            fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'mjs' : 'cjs'}`,
        },
        rolldownOptions: {
            external: ['vue'],
            output: {
                globals: {vue: 'Vue'},
            },
        },
        sourcemap: true,
    },
})