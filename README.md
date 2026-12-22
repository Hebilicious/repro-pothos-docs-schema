# Pothos documentation example

Run `node check.mjs` with Node.js 22 or later. The script checks the HTML of the Getting started page for TypeScript hover information and the GraphQL definition of the hello field.

To check a local build, run `node check.mjs http://localhost:3000`.

On the upstream build at `4a559232c`, the check returns `{ types: false, schema: false }`.
The [fork PR](https://github.com/Hebilicious/hayes-pothos/pull/1) returns `{ types: true, schema: true }`. The example uses the default field nullability, so the return type is `String`.

![Getting started with the inferred name type and generated schema](preview.png)
