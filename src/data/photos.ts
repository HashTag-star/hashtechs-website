// TEMP_IMAGE: temporary stand-in photos from Unsplash, hotlinked (not re-hosted), with credit shown beside each one.
// Replace with real Hashtechs photography (real team, real product screenshots, Ghana settings) before any public launch.
// Alt text is deliberately generic: the photos were found by search and their exact locations are NOT verified.
// No API key is stored in this project; it was only used at lookup time (read from the OpenBot key vault).

export type Photo = {
  id: string;
  alt: string;
  width: number;
  height: number;
  color: string;
  photographer: string;
  photographerUrl: string;
  photoUrl: string;
  small: string;
  regular: string;
};

const UTM = "utm_source=hashtechs_web_preview&utm_medium=referral";
const link = (u: string) => `${u}${u.includes("?") ? "&" : "?"}${UTM}`;

export const PHOTOS = {
  about: {
    id: "E9NPWGBXM9o",
    alt: "A city seen from above (temporary photo)",
    width: 3968,
    height: 2976,
    color: "#404040",
    photographer: "Virgyl Sowah",
    photographerUrl: link("https://unsplash.com/@virgyl"),
    photoUrl: link("https://unsplash.com/photos/aerial-photography-of-city-E9NPWGBXM9o"),
    small: "https://images.unsplash.com/photo-1568025848823-86404cd04ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDM2fA&ixlib=rb-4.1.0&q=80&w=400",
    regular: "https://images.unsplash.com/photo-1568025848823-86404cd04ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDM2fA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  street: {
    id: "cgBjBaC29II",
    alt: "A person selling coconuts on a sunny street (temporary photo)",
    width: 5692,
    height: 3202,
    color: "#f3f3f3",
    photographer: "Ayotunde Agbede",
    photographerUrl: link("https://unsplash.com/@jiljosh"),
    photoUrl: link("https://unsplash.com/photos/man-selling-coconuts-on-a-sunny-street-cgBjBaC29II"),
    small: "https://images.unsplash.com/photo-1775215595284-8eb97d44e761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDM3fA&ixlib=rb-4.1.0&q=80&w=400",
    regular: "https://images.unsplash.com/photo-1775215595284-8eb97d44e761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDM3fA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  mobile: {
    id: "Pao6YVk4s7U",
    alt: "A smartphone resting beside banknotes (temporary photo)",
    width: 5616,
    height: 3744,
    color: "#a6a6a6",
    photographer: "Benjamin Dada",
    photographerUrl: link("https://unsplash.com/@dadaben_"),
    photoUrl: link("https://unsplash.com/photos/white-android-smartphone-beside-banknotes-Pao6YVk4s7U"),
    small: "https://images.unsplash.com/photo-1533234944761-2f5337579079?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDQwfA&ixlib=rb-4.1.0&q=80&w=400",
    regular: "https://images.unsplash.com/photo-1533234944761-2f5337579079?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDQwfA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  work: {
    id: "xXY14yB1JWA",
    alt: "A person working on a laptop at a table (temporary photo)",
    width: 5760,
    height: 3840,
    color: "#262626",
    photographer: "Sweet Life",
    photographerUrl: link("https://unsplash.com/@sweetlifediabetes"),
    photoUrl: link("https://unsplash.com/photos/a-man-sitting-at-a-table-using-a-laptop-computer-xXY14yB1JWA"),
    small: "https://images.unsplash.com/photo-1683107983270-38225df18859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDQxfA&ixlib=rb-4.1.0&q=80&w=400",
    regular: "https://images.unsplash.com/photo-1683107983270-38225df18859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDQxfA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  code: {
    id: "m_HRfLhgABo",
    alt: "Lines of code on a laptop screen on a busy desk (temporary photo)",
    width: 3882,
    height: 2584,
    color: "#d9d9d9",
    photographer: "Christopher Gower",
    photographerUrl: link("https://unsplash.com/@cgower"),
    photoUrl: link("https://unsplash.com/photos/a-macbook-with-lines-of-code-on-its-screen-on-a-busy-desk-m_HRfLhgABo"),
    small: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDQyfA&ixlib=rb-4.1.0&q=80&w=400",
    regular: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTUxMDA2fDB8MXxhbGx8fHx8fHx8fHwxNzk2MjE5MDQyfA&ixlib=rb-4.1.0&q=80&w=1080",
  },
} satisfies Record<string, Photo>;

export const UNSPLASH_HOME = `https://unsplash.com/?${UTM}`;
