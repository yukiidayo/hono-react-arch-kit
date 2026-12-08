/** api-no-string-error-match: message文字列分岐禁止 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'error.message文字列分岐禁止。code付きError+switchのみ',
      solution:
        'AdminNotificationCommandError{code}のようにcode付きクラス化し、controllerはswitch(error.code)で分岐せよ。includes(UNIQUE/FOREIGN KEY)はforeignKeyErrorに統一。詳細: docs/rules/api-no-string-error-match.md',
    },
    messages: {
      violation: 'error.messageの文字列分岐禁止。code付きErrorを使え。',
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
