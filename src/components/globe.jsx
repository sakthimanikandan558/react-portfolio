import IconCloud from "./ui/icon-cloud";

const slugs = [
  "react",
  "javascript",
  "php",
  "laravel",
  "postgresql",
  "redis",
  "html5",
  "css3",
  "tailwindcss",
  "redux",
  "filament",
  "livewire",
  "git",
  "github",
  "bitbucket",
  "visualstudiocode",
  "postman",
  "ubuntu",
  "vite",
  "npm",
  "nodedotjs",
  "linux",
  "googlemaps",
  "razorpay",
];

function IconCloudDemo() {
  return (
    <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg px-8 py-3 bg-transparent">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}

export default IconCloudDemo;
