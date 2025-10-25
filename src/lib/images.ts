export const getUnsplashImage = (width: number, height: number, keywords: string) =>
  `https://source.unsplash.com/random/${width}x${height}?${keywords}`

export const images = {
  hero: getUnsplashImage(1920, 1080, 'cryptocurrency,bitcoin,finance,technology'),
  trading: getUnsplashImage(800, 600, 'trading,charts,finance,business'),
  security: getUnsplashImage(600, 400, 'security,shield,protection,cyber'),
  team: getUnsplashImage(400, 400, 'professional,business,portrait'),
  abstract: getUnsplashImage(1200, 800, 'abstract,geometric,red,pattern'),
}