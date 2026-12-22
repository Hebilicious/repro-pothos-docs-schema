const response = await fetch(new URL('/docs/', process.argv[2] ?? 'https://pothos-graphql.dev'));
if (!response.ok) throw new Error(`HTTP ${response.status}`);

const html = (await response.text())
  .split('</article>')[0]
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
const text = html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
if (!text.includes('SchemaBuilder')) throw new Error('Getting started example missing');

const types = html.includes('twoslash-hover');
const schema = /type Query\s*\{\s*hello\(name: String\): String\s*\}/.test(text);
console.log({ types, schema });
if (!types || !schema) process.exitCode = 1;
