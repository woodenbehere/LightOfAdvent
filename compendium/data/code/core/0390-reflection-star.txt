/* The reflection star, used on the calendar and in pop-ups */
const STAR_PTS =
  '0.00,-7.50 1.88,-2.59 7.13,-2.32 3.04,0.99 4.41,6.07 0.00,3.20 -4.41,6.07 -3.04,0.99 -7.13,-2.32 -1.88,-2.59';
const starSvg = cls =>
  `<svg class="${cls}" viewBox="-8 -8 16 16" aria-hidden="true"><polygon class="refl-star" points="${STAR_PTS}"/></svg>`;
