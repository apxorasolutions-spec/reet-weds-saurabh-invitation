<div align="center">

# Reet 🪷 Saurabh

### A cinematic, scroll-animated wedding invitation website

*Shiva & Parvati theme · Himalayan fly-through · music · RSVP · countdown*

**[▶ View the live invitation](https://reet-weds-saurabh-invitation.vercel.app)**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fapxorasolutions-spec%2Freet-weds-saurabh-invitation&project-name=reet-weds-saurabh-invitation&repository-name=reet-weds-saurabh-invitation)

<img src="docs/preview-1.jpg" alt="Shiva and Parvati in the Himalayas, the opening scene of the invitation" width="100%">

</div>

---

## The experience

Guests don't read this invitation, they travel through it. Every scroll moves the camera through one continuous, hand-painted world, with clouds carrying the guest from one scene to the next.

| | |
|---|---|
| <img src="docs/preview-intro.jpg" alt="Royal doors with the couple's names and an Open the invitation button"> | <img src="docs/preview-2.jpg" alt="Kedarnath temple and the wedding festivities cards"> |
| **Royal doors.** Ornate doors with Shri Ganesh blessings open on a tap or scroll, and the devotional soundtrack begins. | **Wedding festivities.** Golden temple-arch cards swing in for each function, from the ring ceremony to the reception, each with an add-to-calendar link. |
| <img src="docs/preview-3.jpg" alt="Shiva's and Parvati's hands reaching for each other above the clouds"> | <img src="docs/preview-mobile.jpg" alt="The invitation on a phone" width="60%"> |
| **Hands that meet.** Shiva's and Parvati's hands glide together as the guest scrolls, leading into the couple's photo gallery. | **Made for phones.** Most guests open the link from WhatsApp, so every scene is composed for portrait screens first. |

### The journey, scene by scene

1. **Opening doors** with Ganesh vandana and the couple's names
2. **Fly-through** a golden Himalayan arch, past drifting clouds and a starry night sky to Mount Kailash
3. **Blessing** of Shiva and Shakti, and the formal invitation from both families
4. **Kedarnath temple** glowing with diyas, Nandi and a Himalayan waterfall
5. **Wedding festivities**: hanging golden cards for every function
6. **Shivling** with the waterfall and *Om Namah Shivaya*
7. **Meet the bride and groom**, then the hands of Shiva and Parvati meeting
8. **Photo gallery** of the couple
9. **Venue** with one-tap Google Maps directions to Udaipur Field Club
10. **RSVP** card for guests to confirm attendance
11. **Live countdown** to 16 February 2027, 12 noon IST
12. **Finale** under the evening sky

## Highlights

- **Cinematic scroll storytelling** built with GSAP ScrollTrigger and Lenis smooth scrolling
- **Layered 2.5D parallax** scenes that scale as one stage on any screen size
- **Soft cloud transitions** between scenes, no hard edges anywhere
- **Background music** that starts when the doors open, with a play and pause toggle
- **Animated typography** in Cinzel, Cormorant Garamond, Pinyon Script and Tiro Devanagari
- **Fast and self-contained**: all art in WebP, fonts and libraries bundled locally, no build step, no external CDNs
- **Respects reduced-motion settings** for guests who prefer less animation

## Built with

| | |
|---|---|
| Markup & style | HTML5, modern CSS |
| Animation | [GSAP](https://gsap.com) 3 with ScrollTrigger and SplitText |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering) |
| Hosting | [Vercel](https://vercel.com) (static) |

## Project structure

```
.
├── index.html      # every scene of the invitation
├── style.css       # layout, palette and scene styling
├── main.js         # scroll choreography, music, RSVP and countdown
├── fonts.css       # self-hosted font faces
├── art/            # painted scenes, ornaments, photos and music (WebP / MP3)
├── fonts/          # WOFF2 font files
├── vendor/         # GSAP, ScrollTrigger, SplitText and Lenis
├── docs/           # screenshots used in this README
└── vercel.json     # caching headers for Vercel
```

## Run it locally

No install or build needed. Serve the folder with any static server:

```bash
git clone https://github.com/apxorasolutions-spec/reet-weds-saurabh-invitation.git
cd reet-weds-saurabh-invitation
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy your own

Click **Deploy with Vercel** above, or import this repository at [vercel.com/new](https://vercel.com/new). Choose the **Other** framework preset with no build command and the root folder as output. Every push to `main` redeploys automatically.

## Make it yours

Want an invitation like this for your own wedding? The names, dates, functions, venue, photos, music and theme can all be customised. Get in touch to have one designed for you.

---

<div align="center">

*#RabDiReet* · Made with love for Reet & Saurabh · 16 February 2027 · Udaipur

</div>
