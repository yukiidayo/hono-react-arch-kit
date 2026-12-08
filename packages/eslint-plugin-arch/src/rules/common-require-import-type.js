const SOLUTION =
  '型のみのimportは import type { ... } from ... に分けよ。詳細: docs/rules/common-require-import-type.md';

/** common-require-import-type: 型のみimportはimport typeに */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: '型のみimportはimport typeに',
      solution: SOLUTION,
    },
    messages: {
      violation: `型 "{{source}}" はimport typeを使え。${SOLUTION}`,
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
