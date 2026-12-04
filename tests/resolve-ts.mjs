// Lets node run the API's TypeScript as-is: "./x.js" imports resolve to
// "./x.ts" when only the .ts file exists (Vercel's bundler does the same).
import { register } from "node:module";

register(
  "data:text/javascript," +
    encodeURIComponent(`
      export async function resolve(specifier, context, next) {
        try {
          return await next(specifier, context);
        } catch (err) {
          if (specifier.startsWith(".") && specifier.endsWith(".js")) {
            return next(specifier.slice(0, -3) + ".ts", context);
          }
          throw err;
        }
      }`),
  import.meta.url,
);
