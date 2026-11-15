# Photo guide

The website has **10 photo spaces**. Until a photo is added, each space shows a box with the file name and a short description of the photo that belongs there.

## How to add a photo

1. Take or choose the photo (see the list below).
2. Rename the file **exactly** as shown, for example `headshot.jpg`. It can be `.jpg`, `.png` or `.webp`.
3. Put it in this folder: **`src/assets/photos/`**
4. Save, then rebuild or push. The box is replaced by the photo.

The website resizes and compresses every photo by itself, so it loads fast on phones. You don't need to resize anything. Just send the best quality you have, at least as wide as the size listed.

**Important:** photos of Dr Breidi must be real photos of him, not AI images. For the other photos, use your own photos or photos you have a licence for (for example from Unsplash or a paid stock site). Avoid anything that looks fake, too blue or too "stock".

When `SHOW_DEMO_LABELS` is set to `false` in `src/content/site.ts`, any photo space without a photo disappears neatly. The headshot is the exception: it shows the "SB" monogram instead.

---

## The photos

| # | File name | Shape | Minimum size | Where it appears |
|---|-----------|-------|--------------|------------------|
| 1 | `headshot.jpg` | Tall (4:5) | 1200 × 1500 px | Home page top, About page, under each article |
| 2 | `home-laboratory.jpg` | Tall (4:5) | 1200 × 1500 px | Home page, "Why instruct Dr Breidi" |
| 3 | `service-expert-witness.jpg` | Wide (3:2) | 1600 × 1067 px | Home service card and Expert Witness page |
| 4 | `service-consultancy.jpg` | Wide (3:2) | 1600 × 1067 px | Home service card and Laboratory Consultancy page |
| 5 | `service-training.jpg` | Wide (3:2) | 1600 × 1067 px | Home service card and Training page |
| 6 | `about-working.jpg` | Very wide (21:9) | 2000 × 860 px | About page, under the biography |
| 7 | `contact-bath.jpg` | Wide (3:2) | 1600 × 1067 px | Contact page, under the contact details |
| 8 | `insight-brorphine.jpg` | Wide (3:2) | 1600 × 1067 px | Brorphine article |
| 9 | `insight-nitrous-oxide.jpg` | Wide (3:2) | 1600 × 1067 px | Nitrous oxide article |
| 10 | `insight-expert-report.jpg` | Wide (3:2) | 1600 × 1067 px | "How to read a toxicology expert report" article |

---

## What each photo should show

**1. `headshot.jpg`: the most important photo.**
A professional portrait of Dr Breidi from the chest up. Dark suit, plain light or soft grey background, natural light, a calm and friendly expression, looking at the camera. A real photo of him, ideally by a photographer.

**2. `home-laboratory.jpg`**
Dr Breidi in a real laboratory, wearing a white lab coat, next to an instrument such as a mass spectrometer. Bright, clean and natural. Not posed holding coloured liquids.

**3. `service-expert-witness.jpg`**
A desk with a printed report, a pen and reading glasses, seen from above or from the side. Calm, tidy and well lit. Dr Breidi's hands can be in the picture. No real case names should be readable.

**4. `service-consultancy.jpg`**
Inside a modern, tidy laboratory: instruments, sample racks or a scientist at work. Clean white and steel tones, soft light. No company logos visible.

**5. `service-training.jpg`**
Dr Breidi presenting to a small group, or speaking to camera at a desk for a webinar. Professional room, with slides blurred in the background.

**6. `about-working.jpg`**
A wide photo of Dr Breidi at work: reading documents at a desk, or walking through a laboratory. Relaxed and natural, not looking at the camera.

**7. `contact-bath.jpg`**
A calm view of Bath: the Royal Crescent, the honey-coloured stone streets or Pulteney Bridge, in soft daylight.

**8. `insight-brorphine.jpg`**
A close-up of small sample vials in a rack in a laboratory, with shallow focus and cool white light. No drugs or powders shown.

**9. `insight-nitrous-oxide.jpg`**
A quiet British road at dusk with soft, slightly blurred car lights. No people or number plates visible.

**10. `insight-expert-report.jpg`**
A printed report on a desk with a few lines highlighted and a pen beside it. Neutral colours, no readable names.

---

## Tips for a good, consistent look

- Use **natural daylight**, and avoid harsh flash.
- Keep colours **calm and neutral** (whites, greys, navy, warm wood). They match the site.
- Leave a little **space around the subject**. The site crops photos slightly to fit each shape.
- Shoot photos 1, 2, 5 and 6 **on the same day** if possible, so they feel like one set.
- Phone photos are fine for 3, 4 and 7 to 10 if they are sharp and well lit.

## Changing the alt text or descriptions

Every photo's alt text (read aloud for blind users) and description live in `src/content/site.ts` under **`photos`**. To use a photo in a new place, add an entry there and use `<ImageSlot name="..." />` in the page.
