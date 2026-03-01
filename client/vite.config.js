import {defineConfig} from 'vite'

// "build", "server", these are keys
export default defineConfig({

    build: {
        outDir: '../server/public',
        emptyOutDir: true

    },

    server: {
        proxy: {
            '/gifts': {
                target: 'http://localhost:3001'
            }
        },
        proxy: {
            '/public': {
                target: 'http://localhost:3001'
            }
        }
    }
})