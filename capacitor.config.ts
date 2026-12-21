import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { CapacitorConfig } from "@capacitor/cli";

// Overrides opcionais de desenvolvimento em mobile/.env (não commitado).
const envFile = resolve(__dirname, ".env");
if (existsSync(envFile)) {
    try {
        process.loadEnvFile(envFile);
    } catch {
        // .env inválido ou ilegível: segue com as variáveis do ambiente.
    }
}

const PROD_APP_URL = "https://app.omnios.pt";
const serverUrl = process.env.CAPACITOR_SERVER_URL?.trim() || PROD_APP_URL;
const isCleartext = serverUrl.startsWith("http://");

const config: CapacitorConfig = {
    appId: "pt.omnios.app",
    appName: "Omni",
    webDir: "www",
    server: {
        // A app é servida pela web de produção, como o shell Electron.
        // Features novas chegam com o deploy do front, sem rebuild nativo.
        url: serverUrl,
        // Apenas para dev local por http (emulador/LAN); em produção fica false.
        cleartext: isCleartext,
        // Página local mostrada quando o arranque remoto falha.
        errorPath: "offline.html",
    },
    plugins: {
        // Plugin core do Capacitor 9: injeta as safe areas em --safe-area-inset-*.
        SystemBars: {
            insetsHandling: "css",
            initialViewportFitValueHint: "cover",
            style: "DARK",
        },
        SplashScreen: {
            launchShowDuration: 500,
            launchAutoHide: true,
            backgroundColor: "#151419",
            showSpinner: false,
        },
    },
};

export default config;
