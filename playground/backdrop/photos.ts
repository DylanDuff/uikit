import { computed, ref } from "vue"

/*
 * Photos the canvas shows behind glass, from Unsplash (Unsplash License:
 * free to use; credited anyway, as Unsplash asks). Hotlinked from
 * images.unsplash.com, which resizes and re-encodes on request, so each
 * photo is served at the width the screen needs. Colourful, soft subjects
 * on purpose: they give the frosted panels something to refract.
 */
export interface BackdropPhoto {
  /** The photo page slug on unsplash.com/photos/. */
  slug: string
  /** The image path on images.unsplash.com. */
  image: string
  photographer: string
  username: string
}

export const photos: BackdropPhoto[] = [
  {
    slug: "blue-orange-and-yellow-wallpaper-E8Ufcyxz514",
    image: "photo-1618005182384-a83a8bd57fbe",
    photographer: "Milad Fakurian",
    username: "fakurian",
  },
  {
    slug: "landscape-photography-of-mountains-twukN12EN7c",
    image: "photo-1500964757637-c85e8a162699",
    photographer: "simon",
    username: "simon_berger",
  },
  {
    slug: "teal-curved-wallpaper-ERcQ81KaX9g",
    image: "photo-1669295384050-a1d4357bd1d7",
    photographer: "Pawel Czerwinski",
    username: "pawel_czerwinski",
  },
  {
    slug: "green-grass-field-under-pink-sky-F6GPoByBDaU",
    image: "photo-1618588507085-c79565432917",
    photographer: "Navi",
    username: "navi_photography",
  },
  {
    slug: "abstract-purple-and-pink-gradient-waves-nY14Fs8pxT8",
    image: "photo-1620641788421-7a1c342ea42e",
    photographer: "Milad Fakurian",
    username: "fakurian",
  },
  {
    slug: "trees-on-hill-under-yellow-sky-at-daytime-gooBgyq17i0",
    image: "photo-1544084944-15269ec7b5a0",
    photographer: "Sasha Freemind",
    username: "sashafreemind",
  },
  {
    slug: "deep-blue-and-purple-flowing-shapes-_nWaeTF6qo0",
    image: "photo-1620121692029-d088224ddc74",
    photographer: "Richard Horvath",
    username: "ricvath",
  },
  {
    slug: "a-view-of-a-mountain-range-with-clouds-in-the-sky-9nnGzuNbCD0",
    image: "photo-1642810414284-465d01ba8d26",
    photographer: "Andréas BRUN",
    username: "andreasbrun",
  },
  {
    slug: "blue-and-pink-light-illustration-LeG68PrXA6Y",
    image: "photo-1579546929518-9e396f3cc809",
    photographer: "Codioful (Formerly Gradienta)",
    username: "codioful",
  },
]

// Unsplash asks for referral links back to the photo and photographer.
const referral = "utm_source=uikit_playground&utm_medium=referral"
export const photoPage = (photo: BackdropPhoto) => `https://unsplash.com/photos/${photo.slug}?${referral}`
export const photographerPage = (photo: BackdropPhoto) => `https://unsplash.com/@${photo.username}?${referral}`
export const unsplashPage = `https://unsplash.com/?${referral}`

const widths = [1280, 1920, 2560, 3200]
/** The photo resized (and cropped to fit) to `width` px. */
export const imageUrl = (photo: BackdropPhoto, width: number) =>
  `https://images.unsplash.com/${photo.image}?auto=format&fit=crop&q=75&w=${width}`

/** `src` / `srcset` for an <img> that covers the viewport. */
export const imageSources = (photo: BackdropPhoto) => ({
  src: imageUrl(photo, widths[1]),
  srcset: widths.map((width) => `${imageUrl(photo, width)} ${width}w`).join(", "),
  sizes: "100vw",
})

/** The photo on show: a random one per visit, then shuffled on request. */
const index = ref(Math.floor(Math.random() * photos.length))
export const currentPhoto = computed(() => photos[index.value])

/** Move to a different photo, never the same one twice in a row. */
export function shufflePhoto() {
  index.value = (index.value + 1 + Math.floor(Math.random() * (photos.length - 1))) % photos.length
}
