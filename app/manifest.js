export default function manifest() {
  return {
    name: "Smart Donkey", short_name: "Smart Donkey", start_url: "/today", display: "standalone", background_color: "#000212", theme_color: "#0d0f24",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }],
  };
}
