// The scenes of batch 1 (SK-195) and batch 2 (SK-217): name → start of the lesson id.
export const BATCH_1 = { daynight: 'b6bc7d0c', year: '4185216d', eclipse: 'b4b00574', shadow: '58c50fd7', water: 'f2afeece', volcano: '6f34422b' };
export const BATCH_2 = {
  stem: 'b9db74d6', pollination: 'c015c65b', breath: '80c089ce', nerves: 'b0670c67', tide: '78bf7344', quake: 'f7209297', fossil: '89838997',
  puddle: '1f550f2c', waterfall: '4df3f5b6', rainbow: '5eb458e1', rulers: '89f37aec', harelynx: '9a91c0e2', dust: 'b18f28ed',
};
export const SCENES: Record<string, string> = { ...BATCH_1, ...BATCH_2 };
