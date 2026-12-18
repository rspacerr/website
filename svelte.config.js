import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex, escapeSvelte } from 'mdsvex';
import { createHighlighter } from "shiki";
import { transformerMetaHighlight } from '@shikijs/transformers';

// https://shiki.style/themes
const theme = 'gruvbox-dark-medium'
const highlighter = await createHighlighter({
  themes: [theme],
  langs: [
    "c",
    "c++",
    "java",
    "javascript",
    "json",
    "python",
    "shell",
    "toml",
    "typescript",
    "yaml",
  ]
})


/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: [
		vitePreprocess(),
		mdsvex({
			extensions: ['md'],
      // details: https://lucasmelin.com/blog/2026/Jan/20/shiki-mdsvex/
      highlight: {
        highlighter: async (code, lang, meta) => {
          const html = escapeSvelte(
            highlighter.codeToHtml(code, {
              lang,
              theme,
              // https://shiki.style/packages/transformers
              transformers: [transformerMetaHighlight()],
              meta: { __raw: meta }
            })
          );
          return `{@html \`${html}\` }`;
        }
      }
		})
	],

	extensions: ['.svelte', '.svx', '.md'],

	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		adapter: adapter()
	},
};

export default config;
