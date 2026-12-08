import { isIn } from './_helper.js';

/** api-controller-only-valid: controllerはc.req.valid()のみ。独自safeParse禁止 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'controllerはc.req.valid()のみ受け取る',
      solution:
        'openapi route schemaに寄せ、controller内でのsafeParse/query直読みを消せ。TeamController独自schemaはNG例。詳細: docs/rules/api-controller-only-valid.md',
    },
    messages: {
      violation: 'controllerで独自バリデーション "{{found}}" 禁止。c.req.valid()を使え。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!isIn(filename, 'presentation/controllers/')) return {};
    return {
      Identifier(node) {
        if (node.name === 'safeParse') {
          context.report({ node, messageId: 'violation', data: { found: 'safeParse' } });
        }
      },
      MemberExpression(node) {
        const text = context.sourceCode.getText(node);
        if (text === 'c.req.query' || text === 'c.req.param' || text === 'z.object') {
          // c.req.valid('query')は許可、それ以外は警告対象の目安
          if (text !== 'c.req.valid' && (text === 'c.req.query' || text === 'c.req.param')) {
            context.report({ node, messageId: 'violation', data: { found: text } });
          }
        }
      },
    };
  },
};
