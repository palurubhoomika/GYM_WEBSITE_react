import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


// https://vite.dev/config/
export default defineConfig({
    base: "Responsive_Gym-Website_React/",
    plugins: [react()],
})