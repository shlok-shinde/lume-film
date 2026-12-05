// The journal: notes from the bench. The first three are the prints that develop in the darkroom
// scene; every note is in the index below it, where it opens to read.

export type Note = {
  slug: string;
  date: string;
  iso: string;
  title: string;
  excerpt: string;
  body: string[];
  print: { src: string; alt: string; caption: string };
  minutes: number;
};

export const NOTES: Note[] = [
  {
    slug: "the-first-camera-off-the-bench",
    date: "28 November 2026",
    iso: "2026-11-28",
    title: "The first camera off the bench",
    excerpt: "Camera No. 001 left the bench on a Saturday. Its slowest speed ran a hundredth long, and we wrote that down.",
    body: [
      "Camera No. 001 is the specimen: the one we measure, photograph and lend out. It took six days, which is about what every camera will take.",
      "Its calibration card reads 1.01 s at one second and 1/962 at a thousandth. Neither is wrong; that is what the shutter does, and a photographer who knows it can expose for it. Every card will carry the real figures, not the ones engraved on the dial.",
      "The test roll was black and white, shot around the workshop and developed the same evening. Frame 36 was the bench itself.",
    ],
    print: { src: "kiyomizu-hall", alt: "The long pillared hall of Kiyomizu-dera hung with lanterns, around 1890", caption: "Kiyomizu-dera, c. 1890" },
    minutes: 3,
  },
  {
    slug: "why-the-shutter-runs-for-a-day",
    date: "9 October 2026",
    iso: "2026-10-09",
    title: "Why the shutter runs for a day",
    excerpt: "A new cloth shutter is not finished when it is fitted. It settles over its first few thousand firings.",
    body: [
      "The curtains are rubberised cloth on brass rollers, pulled by springs. When they are new, the springs relax a little and the cloth beds in, and the fast speeds drift by a few percent.",
      "So on Tuesday the shutter is fitted and left on a cycling rig that fires it about three thousand times. On Thursday, once it has settled, every speed is timed with a photodiode behind the film gate.",
      "Timing it on Tuesday would be quicker. The card would also be wrong within a month.",
    ],
    print: { src: "chionin-bell", alt: "Four people standing beneath the great bronze bell of Chion-in, around 1890", caption: "The bell of Chion-in, c. 1890" },
    minutes: 2,
  },
  {
    slug: "zone-focusing-cheat-sheet",
    date: "19 September 2026",
    iso: "2026-09-19",
    title: "The zone focusing cheat sheet",
    excerpt: "Pre-focus, stop down and keep the camera at your chest: how to photograph a street without raising the finder.",
    body: [
      "Set the lens to f/8 and turn the focus to 3 m. On a 35 mm lens, everything from about 1.9 m to 7 m is now acceptably sharp: the depth of field scale on the barrel shows the zone between the two 8s.",
      "On an overcast day with ISO 400 film, f/8 needs about 1/250 to 1/500, fast enough for people walking. Now you only need to judge distance, not focus, and you can shoot as the moment arrives.",
      "Practise on lamp posts: guess the distance, then check it in the rangefinder. After a week your guesses will be good enough.",
    ],
    print: { src: "street", alt: "A street in Kyoto around 1890, lined with shopfronts and banners", caption: "A street in Kyoto, c. 1890" },
    minutes: 3,
  },
  {
    slug: "loading-a-roll-without-a-light-leak",
    date: "2 August 2026",
    iso: "2026-08-02",
    title: "Loading a roll without a light leak",
    excerpt: "Load in your own shadow, check the rewind knob turns, and fire two blanks. The whole routine takes thirty seconds.",
    body: [
      "Turn your back to the sun and load in your own shadow; bright light can creep along the film leader into the cartridge.",
      "Pull out just enough leader to reach the take-up spool, close the back, then take up the slack with the rewind knob. As you advance, the knob should turn. If it does not, the film is not moving.",
      "Fire and advance twice to wind past the fogged leader. The counter now reads 1, and you have 36 frames.",
    ],
    print: { src: "nijo", alt: "Pine trees in front of the stone wall and moat of Nijō Castle, around 1890", caption: "Nijō Castle, c. 1890" },
    minutes: 2,
  },
  {
    slug: "why-shoot-film-in-2026",
    date: "14 March 2026",
    iso: "2026-03-14",
    title: "Why shoot film in 2026?",
    excerpt: "Not because it looks old. Because a roll of thirty-six frames changes what you choose to photograph.",
    body: [
      "A phone takes better pictures of most things than a film camera does. That is not the point of film.",
      "With thirty-six frames and no screen, you stop photographing everything and start choosing. You wait for the person to step into the light. You come back when the shadows are longer.",
      "And a week later there is a sheet of negatives, a physical record that will still be readable in a hundred years without a file format.",
    ],
    print: { src: "maruyama", alt: "A lane in Maruyama with cherry trees in flower and a teahouse, around 1890", caption: "Maruyama, c. 1890" },
    minutes: 2,
  },
];
