import { isIn, reportOnImport } from './_helper.js';

/**
 * api-no-domain-depends-infra
 * domainは他層・FWに依存しない。
 * 解決策: 契約はdomain/interfacesに置き、実装はDIで注入せよ。
 * docs: docs/rules/api-no-domain-depends-infra.md
 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'domainはapplication/infrastructure/presentation/hono/drizzleに依存禁止',
      solution:
        'domainから他層importを消し、必要な契約はdomain/interfacesに定義してDIで注入せよ。詳細: docs/rules/api-no-domain-depends-infra.md',
    },
    messages: {
      violation:
        'domain層から "{{source}}" をimport禁止。契約はdomain/interfacesに置きDIで注入せよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!isIn(filename, 'src/domain/')) return {};
    return {
      ImportDeclaration(node) {
        reportOnImport(
          context,
          node,
          /application|infrastructure|presentation|hono|drizzle-orm|drizzle/,
          'violation',
        );
      },
    };
  },
};
