export const jodi34MapViewBox = [50, 185, 910, 300];

const scenes = [
  ['Living Room', 'Jodi Flat_3 & 4_Living Room', 55, 62],
  ['Living Room TV', 'Jodi Flat_3 & 4_Living Room_Tv', 53, 26],
  ['Living Room Passage', 'Jodi Flat_3 & 4_Living Room_Passage', 30, 18],
  ['Mandir Passage', 'Jodi Flat_3 & 4_Living Room_Mandir_Passage', 70, 35],
  ['Kitchen', 'WING A_Jodi Flat_03 & 04_Kitchen', 31, 55],
  ['Study Room', 'WING A_Jodi Flat_03 & 04_Study Room', 69, 65],
  ["Kids' Bedroom", 'WING A_Jodi Flat_03 & 04_Kids Bedroom', 81, 66],
  ['Main Bedroom', 'WING A_Jodi Flat_03 & 04_M Bedroom_Cam_01', 12, 49],
  ['Main Bedroom (View 2)', 'WING A_Jodi Flat_03 & 04_M Bedroom_Cam_02', 18, 63],
  ['Main Bedroom 2', 'WING A_Jodi Flat_03 & 04_M.bedroom 02', 92, 49],
  ['Main Bathroom 2', 'WING A_Jodi Flat_03 & 04_M.bedroom 02 Toilet', 94, 17],
  ['Common Bathroom', 'WING A_Jodi Flat_03 & 04_Common Toilet', 74, 17],
];

export const jodi34Rooms = scenes.map(([name, file, left, top]) => ({
  name,
  src: '/assets/residences/joldiFlat/' + encodeURI(file + '.jpg'),
  cameraPosition: { left, top },
}));

export const jodi34Radar = Object.fromEntries(jodi34Rooms.map(({ src, cameraPosition }) => [
  src, { ...cameraPosition, offset: 0 },
]));
