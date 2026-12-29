import path from 'node:path';
import fs from 'node:fs';
import {
    fileURLToPath
} from 'node:url';
import {
    defineConfig,
    loadEnv
} from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';

const __dirname = path.dirname(fileURLToPath(
    import.meta.url));
const packageJson = JSON.parse(fs.readFileSync(
    path.resolve(__dirname, 'package.json'),
    'utf8'
));

const ENV_FILES = {
    development: 'env/env.local.js',
    local: 'env/env.local.js',
    uat: 'env/env.uat.js',
    production: 'env/env.prod.js',
    prod: 'env/env.prod.js',
};
export default defineConfig(({
    mode
}) => {
    const env = loadEnv(mode, process.cwd(), '');
    const selectedEnv = ENV_FILES[mode] || 'env/env.local.js';

    // Use relative URLs so the same dist can be deployed under /react-app/ or /vite/.
    const basePath = env.VITE_BASE_PATH || './';
    const proxyTarget = env.VITE_PROXY_TARGET || 'http://localhost:8080';

    return {
        base: basePath,
        resolve: {
            alias: {
                '@env': path.resolve(__dirname, selectedEnv),
            },
        },
        plugins: [
            react(),
            legacy({
                modernTargets: ['chrome >= 72', 'firefox >= 66', 'edge >= 80', 'safari >= 14.1'],
                modernPolyfills: true,
                renderLegacyChunks: false,
            }),
        ],
        optimizeDeps: {
            include: ['react-router-dom', 'axios'],
        },
        build: {
            minify: true,
            esbuild: {
                keepNames: true,
            },
            rollupOptions: {
                output: {
                    entryFileNames: `assets/[name]-v${packageJson.version}.js`,
                    chunkFileNames: `assets/[name]-v${packageJson.version}.js`,
                    assetFileNames: `assets/[name]-v${packageJson.version}[extname]`,
                },
            },
            target: ['es2019', 'chrome72', 'firefox66', 'edge80', 'safari14.1'],
            cssTarget: ['chrome72', 'firefox66', 'edge80', 'safari14.1'],
        },
        server: {
            port: 5173,
            open: basePath,
            proxy: {
                '/api': {
                    target: proxyTarget,
                    changeOrigin: true,
                    secure: false,
                },
                '/impactapinew': {
                    target: proxyTarget,
                    changeOrigin: true,
                    secure: false,
                },
            },
        },
    };
});
