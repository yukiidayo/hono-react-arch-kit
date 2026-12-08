import { isIn, reportOnImport } from './_helper.js';

/** web-no-pages-direct-http-dto */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'pages/componentsはapi/http,dto直参照禁止',
      solution:
        'api/contractsからimportせよ。http実装はrouteで注入。例: import type { TodoQueryApi } from ~/features/todos/api/contracts/todo-query-api。詳細: docs/rules/web-no-pages-direct-http-dto.md',
    },
    messages: {
      violation: 'pages/componentsで "{{source}}" 直参照禁止。api/contracts経由にせよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    const isPage = isIn(filename, '/pages/') || isIn(filename, '/components/');
    if (!isPage) return {};
    if (!isIn(filename, 'app/features/')) return {};
    return {
      ImportDeclaration(node) {
        reportOnImport(context, node, /api\/http|api\/dto/, 'violation');
      },
    };
  },
};
