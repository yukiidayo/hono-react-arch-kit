const SOLUTION =
  'code付きErrorクラス (例: TodoNotFoundError) を使い、switch(error.code) / instanceof で分岐せよ。詳細: docs/rules/api-no-string-error-match.md';

/** api-no-string-error-match: message文字列分岐禁止 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'error.message文字列分岐禁止。code付きError+switchのみ',
      solution: SOLUTION,
    },
    messages: {
      violation: `error.messageの文字列分岐禁止。${SOLUTION}`,
    },
    schema: [],
  },
  create(context) {
    return {
      MemberExpression(node) {
        const text = context.sourceCode.getText(node);
        if (text.endsWith('.message') && node.parent && node.parent.type === 'BinaryExpression') {
          const op = node.parent.operator;
          if (op === '===' || op === '!==' || op === 'includes') {
            context.report({ node, messageId: 'violation' });
          }
        }
        if (text.includes('.includes') && text.includes('message')) {
          context.report({ node, messageId: 'violation' });
        }
      },
      CallExpression(node) {
        const text = context.sourceCode.getText(node);
        if (/message.*includes|includes.*UNIQUE|includes.*FOREIGN KEY/.test(text)) {
          context.report({ node, messageId: 'violation' });
        }
      },
    };
  },
};
