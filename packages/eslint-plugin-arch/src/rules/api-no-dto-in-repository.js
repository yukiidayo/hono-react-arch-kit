import { isIn, reportOnImport } from './_helper.js';

/** api-no-dto-in-repository: RepositoryはDTOを受け取らない */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'RepositoryはDTOを受け取らない',
      solution:
        'Repositoryの入出力はdomain型にせよ。DTO→domain変換はapplication serviceで行う。詳細: docs/rules/api-no-dto-in-repository.md',
    },
    messages: {
      violation: 'RepositoryでDTO "{{source}}" をimport禁止。domain型を使え。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    const isRepo =
      isIn(filename, 'domain/interfaces/repositories') ||
      isIn(filename, 'infrastructure/repositories');
    if (!isRepo) return {};
    return {
      ImportDeclaration(node) {
        reportOnImport(context, node, /application\/dto|\/dto\//, 'violation');
      },
    };
  },
};
