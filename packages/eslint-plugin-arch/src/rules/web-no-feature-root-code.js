import { relPath } from './_helper.js';

const SOLUTION =
  'feature直下は index.ts のみ許可。hookは hooks/、表示は pages/ components/、型は model/、外部境界は api/ mock/ へ分けよ。詳細: docs/rules/web-no-feature-root-code.md';

/** web-no-feature-root-code: feature直下は公開indexのみ。層を決めないコードを置かせない */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'feature直下は index.ts のみ許可',
      solution: SOLUTION,
    },
    messages: {
      violation: `feature直下に "{{file}}" を置くな。${SOLUTION}`,
    },
    schema: [],
  },
  create(context) {
    const filename = relPath(context);
    const featureFile = filename.match(/^app\/features\/[^/]+\/([^/]+)$/);
    if (!featureFile) return {};
    const base = featureFile[1];
    if (/^index\.(ts|tsx)$/.test(base)) return {};
    return {
      Program(node) {
        context.report({ node, messageId: 'violation', data: { file: base } });
      },
    };
  },
};
