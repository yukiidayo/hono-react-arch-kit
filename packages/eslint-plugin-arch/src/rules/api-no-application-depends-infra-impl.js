import { isIn, reportOnImport } from './_helper.js';

/**
 * api-no-application-depends-infra-impl
 * applicationはinfra具体実装に依存しない。契約経由のみ。
 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'applicationはinfrastructure具体実装に依存禁止',
      solution:
        'domain/interfacesに契約を切り、containerでinfra実装を注入せよ。MasterImportServiceのparseImportFile直importはNG例。詳細: docs/rules/api-no-application-depends-infra-impl.md',
    },
    messages: {
      violation:
        'application層から "{{source}}" (infra実装) をimport禁止。domain/interfaces経由にせよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!isIn(filename, 'src/application/')) return {};
    return {
      ImportDeclaration(node) {
        reportOnImport(context, node, /infrastructure\//, 'violation');
      },
    };
  },
};
