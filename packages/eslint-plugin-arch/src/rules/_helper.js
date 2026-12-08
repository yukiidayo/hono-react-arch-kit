// helper: ImportDeclarationのsource値を検査する小物
export function isIn(path, part) {
  return path.replace(/\\/g, '/').includes(part);
}

export function reportOnImport(context, node, pattern, messageId, data) {
  const source = node.source && node.source.value;
  if (typeof source !== 'string') return;
  if (pattern.test(source)) {
    context.report({ node: node.source, messageId, data: { source, ...data } });
  }
}
