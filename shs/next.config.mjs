/** @type {import('next').NextConfig} */
export default {
  // NEXT_DIST_DIR lets a production build run without clobbering a running dev server's .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Photos in public/images are served as AVIF/WebP at the right size for each screen.
  images: { formats: ["image/avif", "image/webp"] },
  // Surat is no longer served — send old Surat pages (already in Google) to the matching service / locations page.
  async redirects() {
    return [
      { source: "/locations/surat", destination: "/locations", permanent: true },
      { source: "/:svc-in-surat", destination: "/services/:svc", permanent: true },
    ];
  },
};
