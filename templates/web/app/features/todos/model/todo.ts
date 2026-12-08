// model: React/Router非依存。純粋な型・検証のみ
export type Todo = { id: number; title: string; done: boolean };

export function isValidTitle(title: string): boolean {
  return title.trim().length > 0 && title.length <= 100;
}
