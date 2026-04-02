/**
 * Local bundled images (offline). Source: Pexels (logistics / haulage themed; see jobs in
 * scripts/prepare-images.mjs). Run `npm run prepare-images` to re-download and re-encode
 * JPEGs with sharp (strips EXIF/metadata). Order matches `services` and `blogPosts` in data.ts.
 */
import type { ImageSourcePropType } from 'react-native';

/** 12 services — order matches `services` in data.ts */
export const SERVICE_IMAGES: readonly ImageSourcePropType[] = [
  require('../assets/images/service-01.jpg'),
  require('../assets/images/service-02.jpg'),
  require('../assets/images/service-03.jpg'),
  require('../assets/images/service-04.jpg'),
  require('../assets/images/service-05.jpg'),
  require('../assets/images/service-06.jpg'),
  require('../assets/images/service-07.jpg'),
  require('../assets/images/service-08.jpg'),
  require('../assets/images/service-09.jpg'),
  require('../assets/images/service-10.jpg'),
  require('../assets/images/service-11.jpg'),
  require('../assets/images/service-12.jpg'),
];

/** 6 blog covers — order matches `blogPosts` */
export const BLOG_COVER_IMAGES: readonly ImageSourcePropType[] = [
  require('../assets/images/blog-01.jpg'),
  require('../assets/images/blog-02.jpg'),
  require('../assets/images/blog-03.jpg'),
  require('../assets/images/blog-04.jpg'),
  require('../assets/images/blog-05.jpg'),
  require('../assets/images/blog-06.jpg'),
];

/** Onboarding — 3 heroes + 9 decor (unique assets each) */
export const ONBOARDING_IMAGES = {
  heroes: [
    require('../assets/images/onboard-hero-1.jpg'),
    require('../assets/images/onboard-hero-2.jpg'),
    require('../assets/images/onboard-hero-3.jpg'),
  ] as const,
  decor: [
    require('../assets/images/onboard-decor-01.jpg'),
    require('../assets/images/onboard-decor-02.jpg'),
    require('../assets/images/onboard-decor-03.jpg'),
    require('../assets/images/onboard-decor-04.jpg'),
    require('../assets/images/onboard-decor-05.jpg'),
    require('../assets/images/onboard-decor-06.jpg'),
    require('../assets/images/onboard-decor-07.jpg'),
    require('../assets/images/onboard-decor-08.jpg'),
    require('../assets/images/onboard-decor-09.jpg'),
  ] as const,
} as const;
