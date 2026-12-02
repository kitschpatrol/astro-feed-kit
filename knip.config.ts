import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	ignore: [
		'test/fixtures/site/**', // Loaded by `astro build` in test/e2e.test.ts, which Knip can't trace
	],
	ignoreWorkspaces: ['playground', 'playground-starlight'],
})
