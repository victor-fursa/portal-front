import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());
    return {
        plugins: [
            react(),
            tailwindcss(),
        ],
        server: {
            port: 5173,
            host: true,
        },
        resolve: {
            alias: {
                '@actions': resolve(__dirname, 'src', 'actions'),
                '@assets': resolve(__dirname, 'src', 'assets'),
                '@context': resolve(__dirname, 'src', 'context'),
                '@layouts': resolve(__dirname, 'src', 'layouts'),
                '@pages': resolve(__dirname, 'src', 'pages'),
                '@reducers': resolve(__dirname, 'src/store', 'reducers'),
                '@slices': resolve(__dirname, 'src/store', 'slices'),
                '@routes': resolve(__dirname, 'src', 'routes'),
                '@helper': resolve(__dirname, 'src', 'helper'),
                '@styles': resolve(__dirname, 'src', 'styles'),
                '@project': resolve(__dirname, 'src', 'styles', env.VITE_PROJECT),
                '@/*': resolve(__dirname, 'src'),
            },
        },
    }
})
