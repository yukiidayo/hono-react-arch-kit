/** common-require-import-type: 型のみimportはimport typeに */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: '型のみimportはimport typeに',
      solution:
        'verbatimModuleSyntaxと併用し、型はimport typeで分けよ。例: import type { Todo } from ...。詳細: docs/rules/common-require-import-type.md',
    },
    messages: {
      violation: '型 "{{source}}" はimport typeを使え。',
    },
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source && node.source.value;
        if (typeof source !== 'string') return;
        if (node.importKind === 'type') return;
        if (/\/types$|DTO|Dto$|Api$/.test(source)) {
          const hasOnlyTypeSpecifiers = node.specifiers.every(
            s => s.type === 'ImportSpecifier' && s.importKind === 'type',
          );
          if (node.specifiers.length > 0 && hasOnlyTypeSpecifiers) {
            context.report({ node, messageId: 'violation', data: { source } });
          }
        }
      },
    };
  },
};
