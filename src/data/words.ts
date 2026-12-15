/** From the most used technology to the least. The more it is used, the more words it has. */
const wordsByUse: [technology: string, words: string[]][] = [
  ['Python', ['async def', 'await', 'import', 'yield', 'with open()', 'lambda', 'raise', 'pytest']],
  ['FastAPI', ['@app.get', 'Depends()', 'APIRouter', 'BaseModel', 'HTTPException', 'uvicorn', '/docs']],
  ['PostgreSQL', ['SELECT', 'JOIN', 'INSERT INTO', 'WHERE', 'CREATE INDEX', 'COMMIT', 'ROLLBACK']],
  ['Redis', ['SET', 'EXPIRE', 'LPUSH', 'INCR', 'cache hit']],
  ['Docker', ['docker run', 'compose up', 'COPY . .', 'EXPOSE']],
  ['Node.js', ['npm run', 'app.use()', 'Promise', 'middleware']],
  ['React', ['useState', 'useEffect', 'props']],
  ['Git', ['git push', 'merge', 'rebase']],
  ['IA', ['prompt', 'tokens', 'embedding']],
];

export const words = wordsByUse.flatMap(([, list]) => list);
