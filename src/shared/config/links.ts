import { siteConfig } from "./site";

export const benchmarkLibraryLinks = {
  SSIMULACRA2: "https://github.com/cloudinary/ssimulacra2",
  Butteraugli: "https://github.com/google/butteraugli",
  ImageIO: "https://developer.apple.com/documentation/imageio",
  jpegli: "https://github.com/google/jpegli",
  oxipng: "https://github.com/oxipng/oxipng",
  quantizr: "https://github.com/DarthSim/quantizr",
  pngquant: "https://github.com/kornelski/pngquant",
  Zopfli: "https://github.com/google/zopfli",
  vImage: "https://developer.apple.com/documentation/accelerate/vimage",
  "Core Graphics": "https://developer.apple.com/documentation/coregraphics",
  libjxl: "https://github.com/libjxl/libjxl",
} as const satisfies Record<string, string>;

export const referenceLinks: Readonly<Record<string, string>> = {
  ...benchmarkLibraryLinks,
  "Web3Forms Privacy": "https://web3forms.com/privacy",
  "GitHub Privacy Statement":
    "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement",
  "a-dev": siteConfig.urls.author,
};
