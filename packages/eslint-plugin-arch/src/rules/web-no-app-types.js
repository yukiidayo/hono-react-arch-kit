/** web-no-app-types: app/typesダンプ禁止。model同居が原則 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'app/typesダンプ禁止',
      solution:
        '型はfeatureのmodel/に同居させよ。2feature以上で使う物だけ理由付きでapp/typesへ昇格。place-image-change/sidebar級の案件固有をtemplateに持ち込むな。詳細: docs/rules/web-no-app-types.md',
    },
    messages: {
      violation: 'app/types禁止。feature model同居が原則。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (filename.includes('app/types/')) {
      return {
        Program(node) {
          context.report({ node, messageId: 'violation' });
        },
      };
    }
    return {};
  },
};
