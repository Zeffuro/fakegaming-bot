import fs from 'fs';
import path from 'path';
import openapiTS, { astToString, type OpenAPI3 } from 'openapi-typescript';

async function main(): Promise<void> {
    const openApiPath = path.resolve(import.meta.dirname, '../packages/api/openapi.json');
    const outDir = path.resolve(import.meta.dirname, '../packages/common/types');
    const outFile = path.join(outDir, 'api.d.ts');

    if (!fs.existsSync(openApiPath)) {
        throw new Error(`[generate-api-types] Missing OpenAPI file at ${openApiPath}. Build API first.`);
    }
    const openApiText = fs.readFileSync(openApiPath, 'utf8');
    const schema = JSON.parse(openApiText) as OpenAPI3;

    // Generate types from OpenAPI
    const nodes = await openapiTS(schema);
    const dts = astToString(nodes);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(outFile, dts);
    console.log(`Wrote OpenAPI types to ${outFile}`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
