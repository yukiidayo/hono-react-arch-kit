export const CommonErrors = {
  VALIDATION_ERROR: { code: 'VALIDATION_ERROR', message: '入力が不正です。', status: 400 },
  NOT_FOUND: { code: 'NOT_FOUND', message: '見つかりませんでした。', status: 404 },
} as const;
