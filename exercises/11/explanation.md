# Exercise 11 explained

`// @ts-check` on the first line asks TypeScript to check a plain JavaScript file, using the types written in
JSDoc comments. The file still runs in Node exactly as it is: types only exist for the checker and your editor.

1. **Strict null checks.** `at(-1)` can return `undefined`, and TypeScript makes you handle that case. The crash
   it warned about is exactly the one the runtime test hit.
2. **Narrowing.** A union like `text | tool` only has the properties that both kinds share, which is `type`.
   Checking `reply.type` narrows it to one kind. This is called a discriminated union.
3. **Generics with a constraint.** `@template {{ id: string }} T` means: T can be any type, as long as it has a
   string `id`. The function returns the same T, so the caller keeps the full type of their items.

Another way: write the same code in a `.ts` file with TypeScript syntax. Node 22 runs it directly (`node file.ts`),
and `tsc` checks it:

```ts
export function byId<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
```
